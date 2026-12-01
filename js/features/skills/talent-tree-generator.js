/* ==== Eldoria 7.0: Büyük Yetenek Ağacı (eğitmen yok, her şey ağaçtan) ==== */

/* ---------- 1) YENİ YETENEKLER (Sv 68 ve 84 dal zirveleri) ---------- */
const NEWSK={
 warrior:{arm:[['Kılıç Ustasının Yemini',68,'one',{pow:3.2,critB:25,st:[['bleed',.9,3]]},'Kusursuz bir kesişle derin yara açar.'],['Bin Kesik Sanatı',84,'one',{pow:1.1,hits:5,st:[['defdn',.6,3]]},'Göz kırpmadan beş kesik.']],
  fury:[['Kan Fırtınası',68,'all',{pow:2.2,el:'fire',st:[['burn',.7,3]]},'Öfkesi alev olup yayılır.'],['Savaş Tanrısının Hiddeti',84,'self',{buff:[['atkup',5],['haste',5],['critup',5]]},'Durdurulamaz bir öfkeye bürünür.']],
  prot:[['Demir Kale',68,'allies',{buff:[['shield',4],['defup',4],['regen',3]]},'Takımı çelik bir kaleye alır.'],['Ölümsüz Muhafız',84,'self',{buff:[['taunt',4],['shield',5],['defup',5],['regen',5]]},'Hiçbir darbe onu yıkamaz.']]},
 mage:{fire:[['Anka Alevi',68,'all',{pow:2.3,el:'fire',st:[['burn',.9,3]]},'Küllerinden doğan alevli kuş düşmanları yakar.'],['Cehennem Kapısı',84,'all',{pow:3,el:'fire',bonus:['burn',1.4]},'Yanan düşmanlara ×1.4 cehennem ateşi.']],
  frost:[['Buzul Mezarı',68,'one',{pow:3.4,el:'ice',st:[['freeze',.6,1]]},'Hedefi buzdan bir mezara gömer.'],['Sonsuz Kış',84,'all',{pow:2.4,el:'ice',st:[['slow',1,3],['freeze',.3,1]]},'Dünyayı bitmeyen bir kışa boğar.']],
  arc:[['Zaman Durdurma',68,'allies',{buff:[['haste',4],['focus',4]],mpgain:.2},'Zamanı büker, takım hızlanır.'],['Yıldız Yağmuru',84,'all',{pow:2.8,el:'holy',st:[['defdn',.7,3]]},'Yıldızlar gökten kopar.']]},
 ranger:{mark:[['Kalp Avcısı',68,'one',{pow:4.2,critB:30},'Kalbe nişanlanmış tek ok.'],['Gök Delen Ok',84,'one',{pow:2,hits:3,el:'thun'},'Şimşek gibi üç ok.']],
  beast:[['Sürü Uluması',68,'all',{pow:1.8,el:'earth',st:[['poison',.9,4]]},'Sürüyü çağırır, zehirli dişler saldırır.'],['Yırtıcı Kasırga',84,'all',{pow:2.7,el:'wind',bonus:['poison',1.35]},'Zehirlilere ×1.35 rüzgâr yırtığı.']],
  surv:[['Sis Perdesi',68,'allies',{buff:[['evade',4],['haste',3]]},'Takımı sise gizler.'],['Usta Tuzakçı',84,'all',{pow:1.8,st:[['stun',.45,1],['slow',1,3]]},'Gizli tuzaklar art arda patlar.']]},
 rogue:{assn:[['Kara Mühür',68,'one',{pow:3.6,st:[['poison',1,5]]},'Ölümcül zehri kana mühürler.'],['Sessiz Hüküm',84,'one',{pow:5,bonus:['poison',1.4]},'Zehirli hedefe ×1.4 son hüküm.']],
  shad:[['Gölge Perdesi',68,'self',{buff:[['evade',5],['critup',4]]},'Karanlığa karışır, görünmez olur.'],['Gecenin Sonu',84,'all',{pow:2.8,el:'dark',st:[['blind',.8,3]]},'Gece her yeri yutar.']],
  outl:[['Haydut Baskını',68,'all',{pow:1.2,hits:2,st:[['bleed',.8,3]]},'Arka arkaya iki bıçak yağmuru.'],['Kanlı Çark',84,'all',{pow:2.9,bonus:['bleed',1.4]},'Kanayanlara ×1.4 dönen bıçaklar.']]},
 cleric:{holy:[['Güneş Mührü',68,'one',{pow:3.8,el:'holy',st:[['blind',.6,2]]},'Güneşin gücüyle damgalar.'],['Göksel Kıyamet',84,'all',{pow:2.9,el:'holy',st:[['burn',.6,3]]},'Gökler yanar ve düşer.']],
  heal:[['Şifa Çemberi',68,'allies',{heal:1.4,buff:[['regen',5]]},'Işıktan bir çember takımı sarar.'],['Diriliş Şafağı',84,'dead',{revive:.8},'Düşen dostu şafak ışığıyla kaldırır.']],
  disc:[['Kutsal Ant',68,'allies',{buff:[['shield',4],['defup',4]]},'Takımı kutsal yeminle korur.'],['Değişmez Kale',84,'allies',{buff:[['shield',5],['defup',5],['regen',4]],cure:1},'Hiçbir kötülük içeri sızamaz.']]},
 lancer:{drag:[['Ejder Kanadı',68,'all',{pow:2.3,el:'fire',st:[['burn',.8,3]]},'Alevli kanatlarla süpürür.'],['Gökten İnen Ejder',84,'one',{pow:5,el:'fire',bonus:['burn',1.3]},'Yanan hedefe ×1.3 ejder dalışı.']],
  pierce:[['Şimşek Kazığı',68,'one',{pow:2,hits:2,el:'thun',st:[['defdn',.7,3]]},'Zırhı delen iki şimşek hamlesi.'],['Bin Uçlu Fırtına',84,'all',{pow:1.1,hits:3,st:[['bleed',.6,3]]},'Mızrak ucu her yerdedir.']],
  guard:[['Sarsılmaz Saf',68,'allies',{buff:[['defup',4],['shield',3]]},'Takım tek bir duvar olur.'],['Son Kale Yemini',84,'self',{buff:[['taunt',4],['defup',5],['critup',4],['regen',4]]},'Tüm saldırılara göğüs gerer.']]},
 druid:{nat:[['Kadim Kökler',68,'all',{pow:2,el:'earth',st:[['slow',1,3],['poison',.7,3]]},'Kadim kökler topraktan fışkırır.'],['Dünyanın Öfkesi',84,'all',{pow:3,el:'earth',st:[['stun',.35,1]]},'Toprak ana öfkelenir.']],
  storm:[['Gök Gürleyişi',68,'all',{pow:2.3,el:'thun',st:[['stun',.25,1]]},'Gök gürler, şimşek düşer.'],['Tayfun',84,'all',{pow:2.9,el:'wind',bonus:['slow',1.35]},'Yavaşlamış düşmanlara ×1.35 tayfun.']],
  grow:[['Filizlenen Umut',68,'allies',{heal:1.3,buff:[['regen',5]]},'Takımın etrafında çiçekler açar.'],['Yaşamın Kalbi',84,'allies',{heal:2,cure:1,buff:[['defup',4]]},'Ormanın kalbi takımı arındırır.']]},
 monk:{wind:[['Fırtına Dansı',68,'all',{pow:1.2,el:'wind',hits:2,st:[['slow',.6,2]]},'Rüzgâr gibi dönerek tekmeler.'],['Göklerin Nefesi',84,'self',{buff:[['haste',5],['evade',5],['critup',4]]},'Rüzgârla bir olur.']],
  iron:[['Dağ Deviren',68,'one',{pow:3.8,st:[['stun',.5,1]]},'Dağları deviren tek yumruk.'],['Yüz Ejder Yumruğu',84,'one',{pow:.8,hits:6,el:'fire'},'Altı alevli yumruk.']],
  peace:[['İç Işık',68,'allies',{heal:1.1,buff:[['focus',4]]},'İç huzuru takıma yayar.'],['Nirvana Hali',84,'self',{buff:[['regen',5],['focus',5],['defup',5]],cure:1},'Acı ve korku yok olur.']]}};
for(const k in NEWC){const N=NEWC[k],O=NEWSK[N.base];if(!O)continue;NEWSK[k]={};for(const b in O)NEWSK[k][b]=O[b].map(x=>[clRenName(k,x[0]),x[1],x[2],clRenOpt(k,x[3]),clRenName(k,x[4])])}
for(const cls in NEWSK)for(const b in NEWSK[cls]){const L=NEWSK[cls][b].map((x,i)=>['n9_'+cls+'_'+b+'_'+i,x[0],x[1],i?.36:.3,x[2],x[3],x[4]]);defSk(cls,L,'base');
 for(const x of L){const s=SKX[x[0]];s._b9=b;SK[cls].push(s);const R=typeof skRule==='function'?skRule(s):null;if(R){if(R.fx&&s.fx===undefined)s.fx=R.fx;if(R.ic)s._pic=R.ic}}}
for(const c in SK)SK[c].sort((a,b)=>a.lv-b.lv);

/* ---------- 2) DALLARA DAĞITIM ---------- */
// dal profilleri: element, tür, durum ağırlıkları + isim anahtar kelimeleri
const T9P={
 warrior:{arm:{e:{phys:2,ice:1,thun:1},k:{dmg1:3,dmgA:.5},t:{bleed:2,defdn:2},w:/Kesik|İnfaz|Yar|Kafa|Hükm|Kıran|Son Darbe|Güçlü|Kesiği/},
  fury:{e:{fire:3,wind:2,earth:1.5},k:{dmgA:3,buffS:1.5},t:{atkup:2,haste:2,critup:2,burn:2},w:/Öfke|Fırtına|Kasırga|Girdab|Alev|Çark|Hasad|Savaş Tanrısı|Odak|Nefes/},
  prot:{e:{},k:{buffS:2,buffA:3,heal:3},t:{shield:3,defup:3,taunt:3,regen:2,stun:1.5},w:/Kalkan|Duruş|Kale|İrade|Narası|Kışkırt|Omuz/}},
 mage:{fire:{e:{fire:4},k:{},t:{burn:3},w:/Ateş|Alev|Meteor|Tutuş|Kıvılcım|Süpernova|Yanar/},
  frost:{e:{ice:4,earth:2,wind:1.5},k:{},t:{freeze:3,slow:3},w:/Buz|Sıfır|Kış|Toprak|Prizma|Kasırga|Yağmur|Yavaş/},
  arc:{e:{thun:3,holy:3,dark:3,phys:1},k:{buffS:2,buffA:2},t:{shield:2,focus:2,defdn:1},w:/Arkan|Mana|Zaman|Yıldız|Yıldırım|Şimşek|Statik|Aşırı|Büyü|Element|Analiz|Bariyer/}},
 ranger:{mark:{e:{phys:2,thun:2},k:{dmg1:3},t:{critup:2,focus:2},w:/Delici|Nişan|Ölümcül|Kartal|Göz|Delip|Gök|Kanlı|Şimşek|Av Avcısı|Damga/},
  beast:{e:{earth:3,wind:2},k:{dmgA:2},t:{poison:3,bleed:1.5},w:/Zehir|Engerek|Rüzgar|Rüzgâr|Yağmur|Sürü|Yırtıcı|Islak/},
  surv:{e:{ice:2,fire:2},k:{buffS:2.5,buffA:2.5},t:{slow:2.5,stun:2,blind:2,evade:3,haste:2},w:/Tuzak|Kör|Gölge|Geri|Buz|Ateş|Avcı|Hızlı/}},
 rogue:{assn:{e:{phys:1.5},k:{dmg1:3},t:{poison:3,bleed:2},w:/Zehir|Atardamar|Böbrek|Boğaz|Suikast|Ölüm|Kör Nokta|Sırt|Arkadan|Hassasiyet/},
  shad:{e:{dark:4,ice:1},k:{buffS:3},t:{evade:3,blind:2,focus:1},w:/Gölge|Karanlık|Duman|Hazırlık|Saklan|Klon|Kanlı Ay|Toz|Bekle|Zayıf/},
  outl:{e:{fire:2,wind:2},k:{dmgA:3},t:{bleed:3,stun:1},w:/Bıçak|Kesik|Yağma|Çifte|Kombo|Kıvılcım|Fırtına|Yelpaze|Dans|Plan/}},
 cleric:{holy:{e:{holy:3,thun:3,fire:2},k:{dmg1:2,dmgA:2},t:{blind:2,burn:2},w:/Kutsal Işık|Ateş|Çekiç|Mızra|Yargı|Hüküm|Patlama|Cennet Kapı|Işın|Çivi|Kefaret|Gök|Sel|Zincir/},
  heal:{e:{},k:{heal:4},t:{regen:2},w:/Şifa|Arın|Diriliş|Mucize|Lütuf|Yenilen/},
  disc:{e:{},k:{buffA:3,buffS:3},t:{shield:3,defup:3},w:/Kalkan|Melek|Kutsama|Zırh|Dua|Görü|Odağı|Hakikat|Yayılım/}},
 lancer:{drag:{e:{fire:4,wind:1},k:{},t:{burn:3},w:/Ejder|Alev|Sıçra|Dalış|Kükrem/},
  pierce:{e:{phys:2,thun:3,ice:1.5},k:{dmg1:2.5,dmgA:1},t:{bleed:2,defdn:2},w:/Delici|Dürt|Kanat|Kazık|Delip|Şimşek|Fırtına|Hücum|Uç|Bin Mızrak|Yıldırım|Saplama/},
  guard:{e:{},k:{buffS:3,buffA:3},t:{shield:3,defup:3,taunt:3,stun:1.5},w:/Kalkan|Duvar|Sancak|Saf|Muhafız|Tutuş|Savuruş|Süpürme|Kırık/}},
 druid:{nat:{e:{earth:4,phys:2},k:{},t:{poison:3,slow:2},w:/Diken Fır|Sarmaşık|Kök|Zehir|Deprem|Ent|Böcek|Sürü|Toprak Kale|Gazab/},
  storm:{e:{thun:4,wind:3,holy:2,ice:2},k:{},t:{stun:1},w:/Yıldırım|Şimşek|Fırtına|Rüzgâr|Ay Ateşi|Ay Işını|Ay Tutul|Kasırga|Yağmur Duası/},
  grow:{e:{},k:{heal:4,buffA:3,buffS:2},t:{regen:3,shield:2},w:/Yenilen|Şifa|Kabuk|Form|Ağac|Filiz|Kutsama|Yağmur Çağ|Bütünleş|İçgüdü|Ay Işığı|Diken Zırh|Özü/}},
 monk:{wind:{e:{wind:4,ice:2},k:{dmgA:2.5},t:{haste:3,evade:3},w:/Rüzgâr|Tekme|Kasırga|Dans|Göksel|Sarsıcı|Su|Turna|Hızlı/},
  iron:{e:{phys:2,fire:3,thun:2},k:{dmg1:3},t:{stun:3,defdn:2},w:/Yumruk|Avuç|Darbe|Basınç|Kaplan|Ejder|Kemik|Ölüm|Kıyamet|Yüz|Bin|Delici/},
  peace:{e:{holy:3},k:{buffS:3,buffA:3,heal:3},t:{regen:3,focus:2,shield:2},w:/Meditasyon|Huzur|Ki |Ki$|Beden|Aydınlan|Nirvana|Göz|Öğreti|Toplama|Kalkan/}}};
for(const k in NEWC)T9P[k]=T9P[NEWC[k].base];
const sKind=s=>s.revive||s.tgt==='dead'||(s.heal&&!s.pow)?'heal':s.pow?(s.tgt==='all'?'dmgA':'dmg1'):(s.tgt==='self'?'buffS':'buffA');
function t9Score(s,P){let v=(P.k[sKind(s)]||0);if(s.pow)v+=(P.e[s.el||'phys']||0);for(const x of (s.st||[]).concat(s.buff||[]))v+=(P.t[x[0]]||0)*.8;if(s.bonus)v+=(P.t[s.bonus[0]]||0)*.6;if(P.w.test(s.n))v+=4;return v}
// kademe seviye eşikleri ve dalda gereken puan (o dalın kaçıncı basamağı olduğuna göre)
const LVB=[1,4,8,12,16,20,25,30,36,42,48,55,62,70,80,90];
const BRQ=[0,1,2,4,6,8,11,14,17,21,25,29,34,40,46,52,58,64];
const tierOf=lv=>{let t=0;for(let i=0;i<LVB.length;i++)if(lv>=LVB[i])t=i;return t};
const T9={};            // T9[cls]=[dallar]
for(const k in CTALN)delete CTALN[k];
const T9GEN={k:'gen',n:'Kadim Yol',c:'#d8c48a',ic:'✧',d:'Tüm sınıfların ortak yolu: dayanıklılık, iksir, hız ve av içgüdüsü.'};
const BRDESC={arm:'Tek hedefe yıkıcı, kanatan silah darbeleri.',fury:'Alan hasarı, alev ve kendini güçlendiren öfke.',prot:'Kalkan, savunma ve takımı koruma.',
 fire:'Yakan, patlayan alan büyüleri.',frost:'Dondurma, yavaşlatma ve toprak büyüleri.',arc:'Şimşek, ışık, karanlık ve zaman büyüleri.',
 mark:'Kritik ve delici tek atışlar.',beast:'Zehir, rüzgâr ve doğanın öfkesi.',surv:'Tuzak, kaçınma ve hayatta kalma.',
 assn:'Zehir ve infaz: tek hedefe ölüm.',shad:'Karanlık, kaçınma ve körlük.',outl:'Kanatan bıçak yağmurları.',
 holy:'Kutsal ve şimşek hasarı.',heal:'İyileştirme ve diriltme.',disc:'Kalkanlar ve savunma duaları.',
 drag:'Ejder ateşi ve gökten dalışlar.',pierce:'Zırh delen şimşek hamleleri.',guard:'Mızrak duvarı ve karşı duruş.',
 nat:'Toprak, sarmaşık ve zehir.',storm:'Şimşek, rüzgâr ve ay ateşi.',grow:'Şifa, yenilenme ve dönüşümler.',
 wind:'Hızlı tekmeler ve kaçınma.',iron:'Sersemleten, kıran yumruklar.',peace:'Chi, şifa ve iç huzur.'};
const RUNE={a:'⚔',cr:'✶',cd:'✹',fi:'➶',pi:'⟡',ex:'☠',li:'♥',bo:'♛',hp:'✚',df:'⛨',ev:'≋',th:'✷',ct:'↺',rg:'❀',po:'⚗',lo:'⚡',mp:'◈',mt:'◌',he:'✙',st:'✺',dt:'☣',sp:'➹',ki:'✦',fire:'🜂',ice:'❄',thun:'ϟ',earth:'⛰',wind:'≈',holy:'☼',dark:'☾',phys:'⚒'};
function t9Pas(cls,bk,i,[tpl,nm],lv,max,mul){const T=TPL[tpl],fx={};for(const k in T[0])fx[k]=T[0][k]*mul;
 const d=T[1].replace(/([+%]?)(\d+(?:\.\d+)?)/,(m,a,b)=>a+(+(b*mul).toFixed(1)));return {id:'t9_'+cls+'_'+bk+'_'+i,kind:'pas',n:nm,fx,d,max,lv,rune:RUNE[tpl]||'◆'}}
function t9Build(cls){
 const old=CTAL[cls],brs=old.map(B=>({k:B.k,n:B.n,c:B.c,d:BRDESC[B.k]||'',nodes:[],src:B}));
 const P=T9P[cls];
 // aktifleri dağıt
 const pool=SK[cls].filter(s=>s.group==='base');const cap=Math.ceil(pool.length/3)+3,cnt={};
 const ord=pool.slice().sort((a,b)=>{const sa=brs.map(B=>t9Score(a,P[B.k])),sb=brs.map(B=>t9Score(b,P[B.k]));return (Math.max(...sb)-Math.min(...sb))-(Math.max(...sa)-Math.min(...sa))});
 for(const s of ord){let bk=s._b9;if(!bk){const sc=brs.map(B=>[B.k,t9Score(s,P[B.k])+(cnt[B.k]>=cap?-99:0)-((cnt[B.k]||0)*.04)]).sort((x,y)=>y[1]-x[1]);bk=sc[0][0]}
  cnt[bk]=(cnt[bk]||0)+1;s._b9=bk;brs.find(B=>B.k===bk).nodes.push({id:'n_'+s.id,kind:'act',act:s.id,n:s.n,lv:s.lv,max:1})}
 for(const B of brs){const S=B.src;
  // eski ağaç aktifleri (Sv 18 ve 55)
  for(const sid of ['T_'+cls+'_'+B.k+'_1','T_'+cls+'_'+B.k+'_2'])if(SKX[sid]){SKX[sid]._b9=B.k;B.nodes.push({id:'n_'+sid,kind:'act',act:sid,n:SKX[sid].n,lv:SKX[sid].lv,max:1,big:1})}
  // pasifler
  const PT=[4,8,12,16,25,30,42,48,62,70];S.p.forEach((x,i)=>B.nodes.push(t9Pas(cls,B.k,i,x,PT[i],3,1.5)));
  // dal ustalıkları
  [20,48,80].forEach((lv,i)=>B.nodes.push({id:'t9m_'+cls+'_'+B.k+'_'+i,kind:'mas',n:['Çırak','Kalfa','Usta'][i]+' · '+B.n,lv,max:3,fx:{},d:'Bu daldaki tüm aktif yetenekler +%4 güçlü (kademe başına)',rune:'★'}));
 }
 // sınıf pasifleri (eski eğitmen pasifleri) en uygun dala anahtar düğüm olarak
 for(const ps of Object.values(PSX).filter(x=>x.cls===cls&&!x.id.startsWith(cls+'_'))){const keys=Object.keys(ps.fx).concat(ps.fx.el?Object.keys(ps.fx.el).map(e=>'el_'+e):[]);
  let best=brs[0],bv=-1;for(const B of brs){let v=0;for(const n of B.nodes)if(n.kind==='pas')for(const k in n.fx)if(keys.includes(k))v++;if(v>bv){bv=v;best=B}}
  best.nodes.push({id:'n_ps_'+ps.id,kind:'key',ps:ps.id,n:ps.n,lv:Math.max(4,ps.lv),max:1,d:ps.d,rune:'✪'})}
 // Kadim Yol (ortak)
 const G0={k:'gen',n:T9GEN.n,c:T9GEN.c,d:T9GEN.d,nodes:[]};
 [['hp','Gezgin Bedeni'],['po','İksir Bilgisi'],['rg','Kamp Ateşi'],['sp','Yol Adımı'],['mp','Derin Nefes'],['ki','Avcı Sezgisi'],['ev','Çevik Sezgi'],['df','Yol Zırhı'],['mt','Sakin Zihin'],['li','Kan Bağı']]
  .forEach((x,i)=>G0.nodes.push(t9Pas(cls,'gen',i,x,[2,6,10,14,22,28,36,46,58,72][i],3,1.3)));
 for(const ps of Object.values(PSX).filter(x=>x.cls===cls&&x.id.startsWith(cls+'_')))G0.nodes.push({id:'n_ps_'+ps.id,kind:'key',ps:ps.id,n:ps.n,lv:Math.max(4,ps.lv),max:1,d:ps.d,rune:'✪'});
 brs.push(G0);
 // Uzmanlık dalları (alt sınıf + uyanış)
 for(const sk of SUBOF(cls)){const S=SUB[sk],B={k:'sub_'+sk,sub:sk,n:S.n,c:S.col,d:S.d,nodes:[]};
  for(const s of SK[cls].filter(s=>s.group===sk||s.group===sk+'_awk')){s._b9=B.k;B.nodes.push({id:'n_'+s.id,kind:'act',act:s.id,n:s.n,lv:s.lv,max:1,awk:s.group!==sk,big:s.group!==sk})}
  const el=(SK[cls].filter(s=>s.group===sk&&s.pow).map(s=>s.el||'phys').sort((a,b,L)=>0)[0])||'phys';
  [[el,S.n+' Ruhu'],['a',S.n+' Gücü'],['cr',S.n+' Sezgisi'],['hp',S.n+' Bedeni'],['cd',S.n+' Hükmü']].forEach((x,i)=>B.nodes.push(t9Pas(cls,B.k,i,x,[32,36,42,50,66][i],3,1.6)));
  B.nodes.push({id:'t9m_'+cls+'_'+B.k+'_0',kind:'mas',n:S.n+' Ustalığı',lv:56,max:3,fx:{},d:'Uzmanlık yetenekleri +%4 güçlü (kademe başına)',rune:'★'});
  brs.push(B)}
 // basamaklar
 for(const B of brs){B.nodes.forEach(n=>{n.b=B.k;n.cls=cls;n.tier=tierOf(n.lv);if(!n.d&&n.act)n.d=SKX[n.act].d});
  const tiers=[...new Set(B.nodes.map(n=>n.tier))].sort((a,b)=>a-b);
  B.nodes.forEach(n=>{n.pos=tiers.indexOf(n.tier);n.req=BRQ[Math.min(BRQ.length-1,n.pos)];CTALN[n.id]=n});
  B.nodes.sort((a,b)=>a.tier-b.tier||(a.kind==='act'?0:1)-(b.kind==='act'?0:1)||a.lv-b.lv);B.tiers=tiers}
 return brs}
for(const cls in CTAL)T9[cls]=t9Build(cls);

/* ---------- 3) PUAN, KADEME VE KAYIT MANTIĞI ---------- */
talPts=p=>Math.max(0,p.lvl-1)+(p.talB||0);
const t9Free=(p,id)=>p.talFree&&p.talFree[id];
talSpent=(p,b)=>{let s=0;for(const id in p.tal||{}){const N=CTALN[id];if(!N||N.cls!==p.cls||(b&&N.b!==b))continue;const freeRank=t9Free(p,id)?1:0;s+=Math.max(0,(p.tal[id]||0)-freeRank)}return s};
const t9BrOpen=(p,B)=>!B.sub||p.sub===B.sub;
function t9NodeOpen(p,N){if(N.awk&&!p.awk)return false;const B=T9[p.cls].find(x=>x.k===N.b);return t9BrOpen(p,B)}
const t9AutoRank=(p,s)=>Math.max(1,Math.min(SKRANK,1+Math.floor(Math.max(0,p.lvl-s.lv)/8)));
function t9Grant(p,N){if(N.act){p.sk[N.act]=Math.max(p.sk[N.act]||0,t9AutoRank(p,SKX[N.act]));if(p.load.length<loadSlots(p)&&!p.load.includes(N.act))p.load.push(N.act)}
 if(N.ps){p.ps[N.ps]=1;if(p.psl&&p.psl.length<psSlots(p)&&!p.psl.includes(N.ps))p.psl.push(N.ps)}}
function t9Ensure(p){if(!p||!p.cls||!T9[p.cls])return;p.tal=p.tal||{};p.talFree=p.talFree||{};
 if(!p._t9){p._t9=1;
  // eski ağaç puanları iade, eğitmenden öğrenilenler ücretsiz düğüm olur
  for(const id in p.tal)if(!CTALN[id]||CTALN[id].cls!==p.cls||!CTALN[id].act)delete p.tal[id];
  for(const B of T9[p.cls])for(const N of B.nodes){if((N.act&&p.sk[N.act])||(N.ps&&p.ps[N.ps])){p.tal[N.id]=1;p.talFree[N.id]=1}}}
 // dışarıdan verilen yetenekler (uzmanlık seçimi, uyanış) ücretsiz düğüm sayılır
 for(const B of T9[p.cls])for(const N of B.nodes)if(N.act&&p.sk[N.act]&&!p.tal[N.id]){p.tal[N.id]=1;p.talFree[N.id]=1}
 // başlangıç yetenekleri ücretsiz
 for(const B of T9[p.cls])for(const N of B.nodes)if(N.act&&SKX[N.act].lv<=1&&SKX[N.act].group==='base'&&!p.tal[N.id]){p.tal[N.id]=1;p.talFree[N.id]=1;t9Grant(p,N)}
 // yetenek kademeleri seviyeyle gelir
 for(const id in p.sk){const s=SKX[id];if(s)p.sk[id]=Math.max(p.sk[id],t9AutoRank(p,s))}
  // Eski sürümde ücretsiz başlangıç düğümlerinin yükseltmeleri puan harcamıyordu.
  // Fazla yükseltmeleri mevcut puan bütçesine sığdır; ücretsiz ilk kademe korunur.
  if(!p._t9FreeRankFix){
   let over=Math.max(0,talSpent(p)-talPts(p));
   if(over>0)for(const id in p.tal){
    if(!t9Free(p,id))continue;
    const extra=Math.max(0,(p.tal[id]||0)-1),cut=Math.min(extra,over);
    if(cut){p.tal[id]-=cut;over-=cut}
    if(!over)break;
   }
   p._t9FreeRankFix=1;
  }
 }
{const _rc=recalc;recalc=function(p){try{t9Ensure(p)}catch(e){console.warn(e)}return _rc.apply(this,arguments)}}
function talMigrate(p){t9Ensure(p)}
// sınıf listesi: ağaçtaki tüm yetenekler (uzmanlık sadece seçilene)
classSkills=function(p){const B=T9[p.cls];if(!B)return SK[p.cls];const L=[];for(const b of B){if(!t9BrOpen(p,b))continue;for(const n of b.nodes)if(n.act&&(!n.awk||p.awk))L.push(SKX[n.act])}return L.sort((a,b)=>a.lv-b.lv)};
// dal ustalığı çarpanı
{const _hs=heroSkills;heroSkills=function(p){const L=_hs(p),M={};for(const id in p.tal||{}){const N=CTALN[id];if(N&&N.kind==='mas'&&N.cls===p.cls)M[N.b]=(M[N.b]||0)+p.tal[id]}
 for(const o of L){const b=SKX[o.id];const r=b&&M[b._b9];if(r){const k=1+.04*r;if(o.pow)o.pow=+(o.pow*k).toFixed(2);if(o.heal)o.heal=+(o.heal*k).toFixed(2)}}return L}}
// eğitmen artık yok
learnSkill=function(id){const N=CTALN['n_'+id];toast(N?'Bu yetenek Yetenek Ağacı\'ndan açılır':'Yetenek Ağacı\'na bak');};
function t9Can(p,N){const r=(p.tal||{})[N.id]||0,free=talPts(p)-talSpent(p);
 if(r>=N.max)return 'max';if(!t9NodeOpen(p,N))return N.awk?'awk':'sub';if(p.lvl<N.lv)return 'lv';if(talSpent(p,N.b)<N.req)return 'req';if(free<=0)return 'pt';return 'ok'}

/* ---------- 4) AĞAÇ EKRANI ---------- */
const T9KIND={act:'Aktif Yetenek',pas:'Pasif',key:'Anahtar Pasif',mas:'Dal Ustalığı'};
function t9Ico(N,sz){if(N.act)return icoHTML(skillIcon(SKX[N.act],CLS[G.p.cls].style),sz);return '<span class="t9r">'+(N.rune||'◆')+'</span>'}
function t9Detail(p,N,B){const r=(p.tal||{})[N.id]||0,st=t9Can(p,N),s=N.act&&SKX[N.act];
 let h='<div class="t9d" style="--tc:'+B.c+'"><div class="t9dh"><div class="t9di '+N.kind+'">'+t9Ico(N,56)+'</div><div><small>'+T9KIND[N.kind]+(N.awk?' · Uyanış':'')+'</small><h4>'+N.n+'</h4><span class="mt">'+B.n+' · Sv '+N.lv+'</span></div></div>';
 if(s){h+='<p>'+skDesc(s,Math.max(1,p.sk[s.id]||t9AutoRank(p,s)))+'</p><div class="t9st"><span>'+skType(s)+'</span>'+(s.pow&&EL[s.el]?'<span style="color:'+EL[s.el].c+'">'+EL[s.el].n+'</span>':'')+'<span>'+s.cost+' '+CLS[p.cls].res+'</span>'+(skBaseCd(s)?'<span>⌛ '+skBaseCd(s)+' tur</span>':'')+'</div>'+
  '<p class="mt">Kademesi seviyenle yükselir: her 8 seviyede +1 (en fazla '+SKRANK+'). Şu an kademe '+(p.sk[s.id]||t9AutoRank(p,s))+'.</p>'}
 else h+='<p>'+N.d+(N.max>1?' <span class="mt">(kademe başına)</span>':'')+'</p>';
 h+='<div class="t9rk">'+(N.max>1?Array.from({length:N.max},(_,i)=>'<i class="'+(i<r?'on':'')+'"></i>').join(''):'')+'<b>'+r+' / '+N.max+'</b></div>';
 const why={max:t9Free(p,N.id)&&N.max===1?'✓ Açık':'✓ Tamamlandı',lv:'Seviye '+N.lv+' gerekli',req:'Bu basamak için '+B.n+' dalında '+N.req+' puan gerekli (şu an '+talSpent(p,B.k)+')',pt:'Boş puanın yok',sub:'Önce bu uzmanlığı seçmelisin',awk:'Uyanış sınavını geçince açılır'};
 h+='<div class="t9act">'+(st==='ok'?'<button class="btn gold" data-act="tal:'+N.id+'">'+(r?'Geliştir':'Aç')+' · 1 puan</button>':'<span class="'+(st==='max'?'ok':'mt')+'">'+why[st]+'</span>')+
  (s&&p.sk[s.id]?'<button class="btn sm ghost" data-act="ldo:'+s.id+'">'+(p.load.includes(s.id)?'Yuvadan çıkar':'Yuvaya koy')+'</button>':'')+'</div>';
 return h+'</div>'}
talHTML=function(){const p=G.p;t9Ensure(p);const brs=T9[p.cls],T=p.tal,free=talPts(p)-talSpent(p);
 let bk=G.t9b;if(!brs.find(b=>b.k===bk)){bk=brs[0].k}const B=brs.find(b=>b.k===bk);G.t9b=bk;
 let h='<div class="t9"><div class="t9top"><div class="t9pt"><b>'+free+'</b><span>boş puan</span></div><div class="t9tx mt">Her seviye <b>1 puan</b>. Bir dalda puan harcadıkça daha derin basamaklar açılır. Yetenekler sadece buradan açılır; kademeleri seviyenle kendiliğinden yükselir.</div>'+
  '<button class="btn sm ghost" data-act="talreset"'+(talSpent(p)?'':' disabled')+'>Sıfırla · '+fmtN(talResetCost())+' altın</button></div>';
 h+='<div class="t9tabs">';
 for(const b of brs){const sp=talSpent(p,b.k),tot=b.nodes.reduce((a,n)=>a+n.max,0),op=t9BrOpen(p,b),av=op&&free>0&&b.nodes.some(n=>t9Can(p,n)==='ok');
  if(b.sub&&p.sub&&p.sub!==b.sub)continue;
  h+='<button class="t9tab'+(b.k===bk?' on':'')+(op?'':' lk')+'" style="--tc:'+b.c+'" data-act="t9b:'+b.k+'"><b>'+b.n+'</b><small>'+(b.sub&&!p.sub?'Uzmanlık · Sv 30':sp+' puan')+'</small><i style="width:'+Math.round(sp/tot*100)+'%"></i>'+(av?'<em></em>':'')+'</button>'}
 h+='</div><div class="t9main"><div class="t9tree" style="--tc:'+B.c+'"><p class="t9bd">'+B.d+'</p>';
 if(B.sub&&!p.sub)h+='<div class="t9cq">'+classQuestHTML()+'</div>';
 const sp=talSpent(p,B.k);let sel=CTALN[G.t9n];if(!sel||sel.b!==B.k)sel=B.nodes.find(n=>t9Can(p,n)==='ok')||B.nodes[0];G.t9n=sel.id;
 for(let i=0;i<B.tiers.length;i++){const t=B.tiers[i],ns=B.nodes.filter(n=>n.tier===t),req=BRQ[Math.min(BRQ.length-1,i)],reached=sp>=req&&p.lvl>=LVB[t];
  h+='<div class="t9row'+(reached?' rc':'')+'"><div class="t9lv"><b>Sv '+LVB[t]+'</b><small>'+req+' puan</small></div><div class="t9ns">';
  for(const n of ns){const r=T[n.id]||0,st=t9Can(p,n);
   h+='<button class="t9n '+n.kind+(n.big?' big':'')+(r?' on':'')+(st==='ok'?' can':'')+(st!=='ok'&&!r?' lk':'')+(n.id===sel.id?' sel':'')+'" data-act="t9n:'+n.id+'"'+(n.act?' data-skt="'+n.act+'"':' data-tx="'+txa(n.n+' — '+n.d)+'"')+'><span class="t9g">'+t9Ico(n,n.big?44:36)+'</span>'+(n.max>1?'<i>'+r+'/'+n.max+'</i>':'')+'<small>'+n.n+'</small></button>'}
  h+='</div></div>'}
 h+='</div><div class="t9side">'+t9Detail(p,sel,B)+'<div class="t9sum"><h5>Seçimlerin</h5>'+brs.filter(b=>talSpent(p,b.k)).map(b=>'<div><span style="color:'+b.c+'">'+b.n+'</span><b>'+talSpent(p,b.k)+'</b></div>').join('')+'<p class="mt">Toplam '+talPts(p)+' puan · '+(talPts(p)-free)+' harcandı</p></div></div></div></div>';
 return h};
talAct=function(k,v){const p=G.p;t9Ensure(p);
 if(k==='tal'){const N=CTALN[v];if(!N||N.cls!==p.cls)return;if(t9Can(p,N)!=='ok'){toast('Bu düğüm henüz açılamaz');return}
  p.tal[v]=(p.tal[v]||0)+1;t9Grant(p,N);G.t9n=v;
  if(N.act){banner('Yeni Yetenek!',SKX[N.act].n);sfx('n/virix/Item2A',.5)}else{sfx('n/virix/Item2A',.35)}
  setTimeout(()=>{const el=document.querySelector('.t9n[data-act="t9n:'+v+'"]');if(el){el.classList.add('pop')}},30)}
 else if(k==='talreset'){const c=talResetCost();if(p.gold<c){toast('Yeterli altının yok');return}p.gold-=c;
  for(const id in p.tal){if(t9Free(p,id))continue;const N=CTALN[id];if(N&&N.act){delete p.sk[N.act];p.load=p.load.filter(x=>x!==N.act)}if(N&&N.ps){delete p.ps[N.ps];p.psl=(p.psl||[]).filter(x=>x!==N.ps)}delete p.tal[id]}
  if(!p.load.length){const f=Object.keys(p.sk)[0];if(f)p.load.push(f)}toast('Yetenek ağacı sıfırlandı, puanlar geri verildi')}
 recalc(p);refreshUI();saveGame()};
{const _a=act;act=function(a){const [k,v]=String(a).split(':');
 if(k==='t9b'){G.t9b=v;G.t9n=null;blip(560);renderSkills();const t=document.querySelector('.t9tree');if(t)t.scrollTop=0;return}
 if(k==='t9n'){G.t9n=a.slice(4);blip(640);const tr=document.querySelector('.t9tree'),y=tr?tr.scrollTop:0;renderSkills();const t2=document.querySelector('.t9tree');if(t2)t2.scrollTop=y;return}
 if(k==='ldo'&&G.skTab==='tal'){const tr=document.querySelector('.t9tree'),y=tr?tr.scrollTop:0;const r=_a.apply(this,arguments);const t2=document.querySelector('.t9tree');if(t2)t2.scrollTop=y;return r}
 if(k==='tal'){const tr=document.querySelector('.t9tree'),y=tr?tr.scrollTop:0;const r=_a.apply(this,arguments);const t2=document.querySelector('.t9tree');if(t2)t2.scrollTop=y;return r}
 return _a.apply(this,arguments)}}

/* ---------- 5) YETENEK KİTABI METİNLERİ ---------- */
{const _sb=skBookHTML;skBookHTML=function(){return _sb().replace(/Sv (\d+) · [\d.,]+ altın/g,'Ağaçtan · Sv $1').replace('Henüz pasif öğrenmedin. Kamptaki Yetenek Ustası öğretir.','Henüz pasif yok. Yetenek Ağacı\'ndaki ✪ anahtar düğümlerden açılır.').replace(/>Öğrenilmemiş</,'>Ağaçta Kilitli<')}}
{const _sd=skDetailHTML;skDetailHTML=function(s){return _sd(s).replace(/Yetenek Ustası'ndan [\d.,]+ altına öğren \(Sv (\d+)\)/,'Yetenek Ağacı\'ndan açılır (Sv $1) <button class="btn sm" data-act="sktab:tal">Ağaca git</button>')}}

/* ---------- 6) GÖREV YENİLEMESİ ---------- */
// tecrübe düşük, görev sayısı yüksek: hızlı geçiş yerine bölgeyi yaşamak
for(const id in QS){const q=QS[id];if(q._x9)continue;q._x9=1;q.xpf=+(q.xpf*(q.boss?.8:.6)).toFixed(3)}
const QEV={elite:'Elit yaratık yen',night:'Gece vakti yaratık yen',puz:'Bölgede bir mühür bulmacası çöz',gather:'Maden, ağaç, ot ya da balık topla',craft:'Zanaat ile bir şey üret',cook:'Ocakta yemek pişir',fish:'Bu bölgede balık tut',vista:'Manzara noktası keşfet',reac:'Savaşta element tepkimesi oluştur'};
const qzh=(zi,i)=>((zi+3)*2654435761+i*97)%1000/1000;
ZONES.forEach((Zn,zi)=>{const L0=Zn.lv[0],L1=Zn.lv[1],lvAt=f=>Math.round(L0+(L1-L0)*f),npc=r=>Zn.npcs.find(n=>n.role===r),qg=npc('quest'),sd=npc('side'),lo=npc('lore')||sd,cr=npc('craft')||lo,sh=npc('shop')||sd,zn=Zn.name;
 const m3=QS['q'+zi+'_m3'],s3=QS['q'+zi+'_s3'];
 if(m3)Object.assign(m3,{kind:'ev',ev:'elite',n:2,en:[],t:'Seçkinlerin Kanı',tx:zn+' yaratıklarının arasında daha iri, daha kurnaz olanlar var. Elitlerden ikisini indir; sürüler başsız kalsın.'});
 if(s3)Object.assign(s3,{kind:'ev',ev:'gather',n:6,en:[],t:'Toprağın Cömertliği',tx:'Kamp ikmal bekliyor. '+zn+' topraklarından 6 kez kaynak topla: maden, ağaç, şifalı ot ya da balık.'});
 const wat=THM[Zn.theme]&&['water','ice','swamp'].includes(THM[Zn.theme].wat);
 const X=[
  [cr,{kind:'ev',ev:'craft',n:2},'Ustanın Çırağı','Atölyede elin alışsın. İki şey üret; ne olduğu fark etmez, emek önemli.',.12,.35,1,0],
  [sd,{kind:'ev',ev:'night',n:6},'Gece Nöbeti','Karanlık çökünce '+zn+' başka bir yere dönüşür. Gece avcılarından 6 tanesini yen.',.3,.5,1.2,1],
  [lo,{kind:'ev',ev:'puz',n:1},'Mühürlü Sır','Bu topraklarda kadim mühürler var. Birini çöz, içindekini bana anlat.',.2,.45,1.2,1],
  [lo,{kind:'ev',ev:'vista',n:2},'Ufkun Ötesi','Haritacılar '+zn+' için yeni çizimler bekliyor. İki manzara noktası keşfet.',.08,.35,1,0],
  [cr,{kind:'ev',ev:'cook',n:2},'Sıcak Bir Kap','Askerler soğuk ekmekten bıktı. Ocakta iki yemek pişir, kampa moral olsun.',.25,.35,1,0],
  [sd,{kind:'ev',ev:'reac',n:5},'Elementlerin Dansı','Islak bir yaratığı şimşekle çarpmak gibi… Savaşta 5 element tepkimesi oluştur.',.5,.5,1.2,1],
  [qg,{kind:'kill',en:[(Zn.fbs&&Zn.fbs[0]||{}).key].filter(Boolean),n:1},'Taht Kavgası','Bölgenin hükümdarlarından biri, '+(Zn.fbs&&Zn.fbs[0]?EN[Zn.fbs[0].key].n.split(',')[0]:'bir saha bossu')+', yolları tutuyor. Yık onu.',.65,.7,1.6,2],
  [sh,{kind:'ev',ev:'fish',n:3},'Kıyıdaki Pazar','Tezgâhım taze balık istiyor. Bu bölgenin sularından 3 balık getir.',.15,.35,1.1,0]];
 let k=0;X.forEach((x,i)=>{const [giver,goal,t,tx,f,xpf,gf,item]=x;if(!giver)return;if(goal.ev==='fish'&&!wat)return;if(goal.kind==='kill'&&!goal.en.length)return;
  if(i<6&&qzh(zi,i)<.22)return; // her bölgede birkaç farklı görev eksik: tekrar hissi azalır
  const id='q'+zi+'_x'+i,min=Math.max(1,lvAt(f));addQ(id,Object.assign({z:zi,npc:giver.id,pre:0,t,tx,min,lv:min,xpf:+(xpf*.45).toFixed(3),gf,item,_x9:1},goal));
  giver.quests=(giver.quests||[]).concat([id]);k++})});
function qEv(k,n){const p=G.p;if(!p||!p.q)return;let ch=0;for(const id in p.q){const q=QS[id];if(q&&q.kind==='ev'&&q.ev===k&&q.z===G.zi&&p.q[id].n<q.n){p.q[id].n=Math.min(q.n,p.q[id].n+(n||1));ch=1}}if(ch)try{renderTracker()}catch(e){}}
{const _da=dailyAdd;dailyAdd=function(k,n){const r=_da.apply(this,arguments);if(k!=='gather'||!G.fish)qEv(k,n);return r}}
{const _fe=fishEnd;fishEnd=function(ok){const r=_fe.apply(this,arguments);if(ok){qEv('fish',1);qEv('gather',1)}return r}}
{const _dc=doCook;doCook=function(){const r=_dc.apply(this,arguments);qEv('cook',1);return r}}
{const _et=exploreTick;exploreTick=function(){const p=G.p,b=p&&p.vistas?Object.keys(p.vistas).length:0;const r=_et.apply(this,arguments);if(p&&p.vistas&&Object.keys(p.vistas).length>b)qEv('vista',1);return r}}
// kabul edilince, bölgede zaten yapılmış keşif/bulmaca sayılır
{const _ac=acceptQ;acceptQ=function(id){const q=QS[id],p=G.p;const r=_ac.apply(this,arguments);if(q&&q.kind==='ev'&&p.q[id]){
 if(q.ev==='vista')p.q[id].n=Math.min(q.n,Object.keys(p.vistas||{}).filter(v=>v.startsWith('vs'+q.z+'_')).length);
 if(q.ev==='puz')p.q[id].n=Math.min(q.n,Object.keys(p.puz||{}).filter(v=>v.startsWith('pz'+q.z+'_')).length)}return r}}

/* ---------- 7) ARANAN CANAVARLAR (panoda kalıcı nadir av sözleşmeleri) ---------- */
{const _gb=genBounties;genBounties=function(){const r=_gb.apply(this,arguments);const p=G.p;if(p.bounty)p.bounty.list=p.bounty.list.filter(b=>b.kind!=='rare');return r}}
function wantedRew(k){const Z=G.Z,lv=Z.lv[1];return {g:Math.round((120+lv*55)*3),tok:10+Math.floor(lv/10),xp:Math.round(need(Math.max(1,G.p.lvl))*.12)}}
function wantedHTML(){const p=G.p,Z=G.Z;if(!Z.rare||!Z.rare.length)return '';p.wanted=p.wanted||{};
 let h='<div class="wtd"><h5>☠ Aranan Canavarlar <small class="mt">nadir görünürler; bulursan avla, kanıtını getir</small></h5><div class="wtdl">';
 for(const k of Z.rare){const d=EN[k],got=(p.rareK||{})[k]||0,done=p.wanted[k],R=wantedRew(k);
  h+='<div class="wtc'+(done?' done':got?' ready':'')+'"><div class="wtp">'+'<b>☠</b>'+'</div><div class="wtt"><b>'+d.n.split(',')[0]+'</b><small>'+(d.n.split(',')[1]||'').trim()+'</small><span class="gold">'+fmtN(R.g)+' altın · '+R.tok+' Şeref Nişanı · Destansı eşya</span></div>'+
   (done?'<span class="ok">✓ Ödül alındı</span>':got?'<button class="btn sm gold" data-act="wanted:'+k+'">Ödülü Al</button>':'<span class="mt">Aranıyor</span>')+'</div>'}
 return h+'</div></div>'}
{const _bh=bountyHTML;bountyHTML=function(){const h=_bh.apply(this,arguments);return (G.bTab||'ctr')==='ctr'?h+wantedHTML():h}}
{const _a=act;act=function(a){const [k,v]=String(a).split(':');if(k==='wanted'){const p=G.p;p.wanted=p.wanted||{};if(p.wanted[v]||!((p.rareK||{})[v]))return;p.wanted[v]=1;const R=wantedRew(v);p.gold+=R.g;addMat('Şeref Nişanı',R.tok);addXp(R.xp);
 const it=genItem(G.Z.lv[1]+2,rollW([0,0,0,70,27,3]),undefined,p.cls);giveItem(it);banner('☠ Av Tamamlandı',EN[v].n.split(',')[0]);sfx('k2:win',.5);toast('Ödül: '+fmtN(R.g)+' altın, '+R.tok+' Şeref Nişanı, <span style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</span>',true);refreshUI();saveGame();return}return _a.apply(this,arguments)}}
// nadir yaratık ve olay ödülleri daha değerli
{const _rd=rollDrops;rollDrops=function(f){const L=_rd.apply(this,arguments)||[];try{if(f&&f.d&&f.d.rare&&!f.added)L.push(genItem(f.lvl+2,rollW([0,0,20,55,22,3]),undefined,G.p.cls));
 if(f&&f.d&&f.d.evt&&!f.added&&Math.random()<.6)L.push(genItem(f.lvl+1,rollW([0,0,40,45,15,0]),undefined,G.p.cls))}catch(e){}return L}}

/* ---------- 8) YENİ DÜNYA OLAYLARI ---------- */
const EVN={star:['☄ Düşmüş Yıldız','#9fd8ff','Gökten bir yıldız parçası düştü. Sıcakken topla.'],wounded:['✚ Yaralı Gezgin','#ff9a8a','Yol kenarında yaralı biri yardım bekliyor. (1 can iksiri ister)'],ambush:['⚔ Haydut Zulası','#ffb050','Zulayı koruyan elitleri yen, sonra sandığı aç.'],ritual:['☾ Karanlık Ayin','#c890ff','Gece yapılan bir ayin. Bozarsan çağırdıkları seninle savaşır.']};
function evSpot(){const P=G.p,W=G.W;for(let t=0;t<120;t++){const a=Math.random()*6.283,d=rnd(500,1100),x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d;if(x<200||y<200||x>WZ.w-200||y>WZ.h-200)continue;if(blockedAt(x,y,30))continue;if(Math.hypot(x-W.camp.x,y-W.camp.y)<W.camp.r+250)continue;return [x,y]}return null}
function newEvent9(){const now=G.p.play||0,cd=G.evtCd||(G.evtCd={});const opts=['star','wounded','ambush'].concat(isNight()?['ritual','ritual']:[]).filter(k=>!(now<(cd[k]||0)));if(!opts.length)return false;
 const k=pick(opts),s=evSpot();if(!s)return false;const [x,y]=s;cd[k]=now+1500;const E=EVN[k],ev={k,x,y,t:k==='ambush'?420:240};
 if(k==='wounded'){const H=['short','long','bangs','messy'];const L={sex:Math.random()<.5?'m':'f',skin:pick(['light','bronze','olive']),hair:pick(['long','messy','bangs']),hc:pick(['black','chestnut','blonde','gray']),eyes:'brown',vis:['c_tabard_white','l_pants_brown','f_boots_brown']};try{preloadLook(L);ev.ch=charSprite(L)}catch(e){}}
 if(k==='ambush'){ev.foes=[];const ms=G.Z.mons;for(let i=0;i<3;i++){const a=i*2.1,e=makeMapEnemy(pick(ms),x+Math.cos(a)*90,y+Math.sin(a)*70,cl(G.p.lvl+1,G.Z.lv[0],G.Z.lv[1]+2),true);e.amb=1;G.enemies.push(e);ev.foes.push(e);monPre(e.d)}}
 G.events.push(ev);banner(E[0],E[2].split('.')[0]);feed('<b style="color:'+E[1]+'">'+E[0]+':</b> '+E[2],1);try{sfx('n/fsl/Spell_01',.3)}catch(e){}return true}
{const _re=randomEvent;randomEvent=function(){if(Math.random()<.5&&newEvent9())return;return _re.apply(this,arguments)}}
{const _ue=useEvent;useEvent=function(ev){const p=G.p;if(!EVN[ev.k])return _ue.apply(this,arguments);const lv=G.Z.lv[1];
 if(ev.k==='star'){ev.t=0;const n=ri(2,4);addMat('Güçlendirme Taşı',n);if(Math.random()<.6)addMat('Şans Tozu',1);const gm=dropGem(evLv(lv));const g=Math.round((30+lv*12)*ri(3,5));p.gold+=g;burst(ev.x,ev.y-10,'#bfe8ff',40,260,1,3);ring(ev.x,ev.y,90,'#9fd8ff',.8);sfx('k2:lvl',.4);
  banner('☄ Yıldız Parçası','+'+n+' Güçlendirme Taşı, '+gm+', +'+fmtN(g)+' altın')}
 else if(ev.k==='wounded'){if(!(p.pot.hp>0)){toast('Yaralı gezgine verecek can iksirin yok.');return}p.pot.hp--;ev.t=0;const g=Math.round((40+lv*20)*ri(2,4));p.gold+=g;let msg='+'+fmtN(g)+' altın';
  if(Math.random()<.55){const it=genItem(lv+1,rollW([0,10,50,35,5,0]),undefined,p.cls);giveItem(it);msg+=', <span style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</span>'}
  if(Math.random()<.4){p.buff={k:'xp',v:.25,t:300,n:'Gezginin Duası'};recalc(p);msg+=', 5 dk +%25 tecrübe'}
  feed('<b class="ok">✚ Gezgin:</b> “Hayatımı kurtardın. Al, bunlar senin olsun.”',1);toast(msg,true);sfx('n/virix/Item2A',.4)}
 else if(ev.k==='ambush'){const alive=(ev.foes||[]).filter(e=>G.enemies.includes(e)&&!e.dead);if(alive.length){toast('Önce zulayı koruyan '+alive.length+' elit yaratığı yen.');return}
  ev.t=0;const g=Math.round((50+lv*25)*ri(3,6));p.gold+=g;const it=genItem(lv+2,rollW([0,0,35,50,15,0]),undefined,p.cls);giveItem(it);addMat('Güçlendirme Taşı',ri(1,3));sfx('open-chest');burst(ev.x,ev.y-14,'#ffd24a',30,220,.9,3);
  toast('Zula: +'+fmtN(g)+' altın, <span style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</span>',true)}
 else if(ev.k==='ritual'){ev.t=0;const k=Object.keys(EN).filter(x=>x.startsWith('ng_'));const t=k.length?pick(k):pick(G.Z.mons);const e=makeMapEnemy(t,ev.x+50,ev.y,G.Z.lv[1]+2,true);e.ritual=1;G.enemies.push(e);monPre(e.d);
  feed('<b style="color:#c890ff">☾ Ayin bozuldu!</b> Çağrılan yaratık saldırıyor.',1);p._ritual=(p._ritual||0)+1;startBattle(e,'player')}
 saveGame();refreshUI()}}
// ayin yaratığı yenilince ödül
{const _rd2=rollDrops;rollDrops=function(f){const L=_rd2.apply(this,arguments)||[];try{if(f&&f.ritual){dropGem(evLv(f.lvl));addMat('Şans Tozu',1);L.push(genItem(f.lvl+1,rollW([0,0,10,60,27,3]),undefined,G.p.cls))}}catch(e){}return L}}
{const _de=drawEvent;drawEvent=function(c,ev,hv){if(!EVN[ev.k])return _de.apply(this,arguments);const E=EVN[ev.k],t=G.t;
 if(ev.k==='star'){glowXY(c,ev.x,ev.y-8,(hv?90:70)+Math.sin(t*3)*8,'#9fd8ff55');c.save();c.fillStyle='#2a2f3a';c.beginPath();c.ellipse(ev.x,ev.y,30,12,0,0,6.283);c.fill();c.translate(ev.x,ev.y-14);c.rotate(Math.sin(t)*.05);
  c.fillStyle='#dff4ff';c.beginPath();c.moveTo(0,-18);c.lineTo(9,-2);c.lineTo(3,12);c.lineTo(-7,10);c.lineTo(-10,-4);c.closePath();c.fill();c.fillStyle='#7fc8ff';c.beginPath();c.moveTo(0,-18);c.lineTo(9,-2);c.lineTo(0,2);c.closePath();c.fill();c.restore();
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='#bfe8ff';for(let i=0;i<5;i++){const k=(t*.5+i/5)%1;c.globalAlpha=1-k;c.fillRect(ev.x-14+i*7,ev.y-20-k*46,2,2)}c.restore()}
 else if(ev.k==='wounded'){drawShadow(c,ev.x,ev.y,14);drawProp(c,'barrel',ev.x+26,ev.y+2,.9);if(ev.ch)drawChar(c,ev.ch,'hurt',2,5,ev.x,ev.y,1);else{c.fillStyle='#8a5a3a';c.fillRect(ev.x-14,ev.y-8,28,10)}
  c.save();c.globalAlpha=.6+Math.sin(t*4)*.3;c.fillStyle='#ff6a5a';c.fillRect(ev.x-2,ev.y-62,4,12);c.fillRect(ev.x-6,ev.y-58,12,4);c.restore()}
 else if(ev.k==='ambush'){drawShadow(c,ev.x,ev.y,16);drawProp(c,'crate',ev.x,ev.y+2,1.1);drawProp(c,'barrel',ev.x+26,ev.y+6,.9);const alive=(ev.foes||[]).some(e=>G.enemies.includes(e)&&!e.dead);if(!alive)glowXY(c,ev.x,ev.y-14,60+Math.sin(t*3)*6,'#ffd24a44')}
 else if(ev.k==='ritual'){glowXY(c,ev.x,ev.y-20,(hv?100:80)+Math.sin(t*2)*10,'#a060ff44');c.save();c.strokeStyle='#b07aff';c.globalAlpha=.7;c.lineWidth=2;c.beginPath();c.ellipse(ev.x,ev.y,46,18,0,0,6.283);c.stroke();
  for(let i=0;i<5;i++){const a=t*.6+i*1.2566;c.fillStyle='#e0c8ff';c.fillRect(ev.x+Math.cos(a)*46-2,ev.y+Math.sin(a)*18-8,4,8)}c.restore();drawProp(c,'menhir',ev.x,ev.y,.9)}
 label(c,E[0],ev.x,ev.y-74,E[1],11)}}
{const _mt=mapTipHTML;mapTipHTML=function(o){if(o.t==='v'&&o.o&&EVN[o.o.k]){const E=EVN[o.o.k];return '<div class=ttl style="color:'+E[1]+'">'+E[0]+'</div><p>'+E[2]+'</p><p class=mt>Tıkla: etkileş · '+Math.ceil(o.o.t)+' sn sonra kaybolur</p>'}return _mt.apply(this,arguments)}}

/* ---------- 9) IŞINLANMA KAPISI (animasyonlu rün kapısı) ---------- */
function drawRuneGate(c,x,y){const t=G.t||0,P=Math.round;c.save();
 // taban: rünlü taş platform
 c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(x,y+4,58,18,0,0,6.283);c.fill();
 c.fillStyle='#3a3f4f';c.beginPath();c.ellipse(x,y,52,16,0,0,6.283);c.fill();c.fillStyle='#4d5468';c.beginPath();c.ellipse(x,y-3,52,15,0,0,6.283);c.fill();
 c.fillStyle='#2b2f3d';c.beginPath();c.ellipse(x,y-3,38,10,0,0,6.283);c.fill();
 c.globalCompositeOperation='lighter';
 for(let i=0;i<12;i++){const a=i/12*6.283+t*.35,px=x+Math.cos(a)*45,py=y-3+Math.sin(a)*13.5,on=.45+.55*Math.max(0,Math.sin(t*2.2-i*.9));c.globalAlpha=on;c.fillStyle=i%3?'#7fe8ff':'#c4a6ff';c.fillRect(P(px)-2,P(py)-1,4,2)}
 c.globalAlpha=.5+.2*Math.sin(t*3);c.strokeStyle='#7fe8ff';c.lineWidth=1.5;c.beginPath();c.ellipse(x,y-3,38,10,0,0,6.283);c.stroke();
 c.globalCompositeOperation='source-over';c.globalAlpha=1;
 // iki dikili taş
 for(const s of [-1,1]){const px=x+s*40,top=y-86;
  c.fillStyle='#2a2e3a';c.fillRect(px-8,top+10,16,78);c.fillStyle='#596178';c.fillRect(px-8,top+10,s<0?5:11,78);c.fillStyle='#6f7891';c.fillRect(px-8,top+10,16,4);
  c.fillStyle='#3a4052';c.fillRect(px-10,y-12,20,8);
  // dikili taş rünleri
  for(let k=0;k<3;k++){const on=.4+.6*Math.max(0,Math.sin(t*2-k*1.1+s));c.globalAlpha=on;c.fillStyle='#7fe8ff';c.fillRect(px-1,top+24+k*18,2,8);c.fillRect(px-3,top+27+k*18,6,2)}
  c.globalAlpha=1;
  // tepe kristali
  const fy=top+Math.sin(t*1.6+s)*3;c.fillStyle='#b8f4ff';c.beginPath();c.moveTo(px,fy-14);c.lineTo(px+7,fy-3);c.lineTo(px,fy+6);c.lineTo(px-7,fy-3);c.closePath();c.fill();
  c.fillStyle='#5cc8f0';c.beginPath();c.moveTo(px,fy-14);c.lineTo(px+7,fy-3);c.lineTo(px,fy-1);c.closePath();c.fill();
  c.globalCompositeOperation='lighter';const g=c.createRadialGradient(px,fy-4,0,px,fy-4,26);g.addColorStop(0,'rgba(127,232,255,.55)');g.addColorStop(1,'rgba(127,232,255,0)');c.fillStyle=g;c.fillRect(px-26,fy-30,52,52);c.globalCompositeOperation='source-over'}
 // ortadaki girdap
 const cy=y-48;c.globalCompositeOperation='lighter';
 const g=c.createRadialGradient(x,cy,0,x,cy,34);g.addColorStop(0,'rgba(200,240,255,.75)');g.addColorStop(.45,'rgba(110,150,255,.35)');g.addColorStop(1,'rgba(120,80,255,0)');c.fillStyle=g;c.beginPath();c.ellipse(x,cy,24,36,0,0,6.283);c.fill();
 for(let i=0;i<4;i++){c.save();c.translate(x,cy);c.rotate(t*(i%2?1.4:-1.1)+i);c.scale(1,1.5);c.strokeStyle=i%2?'rgba(196,166,255,.6)':'rgba(127,232,255,.7)';c.lineWidth=2;c.beginPath();c.arc(0,0,10+i*3.5,i,i+3.6);c.stroke();c.restore()}
 // yükselen kıvılcımlar
 for(let i=0;i<10;i++){const k=(t*.45+i/10)%1,px=x+Math.sin(i*2.3+t)*(10+i%4*5),py=y-6-k*90;c.globalAlpha=(1-k)*.9;c.fillStyle=i%2?'#7fe8ff':'#e0d0ff';c.fillRect(P(px),P(py),2,2)}
 c.restore()}
{const _dp=drawProp;drawProp=function(c,key,x,y,s,alpha){if(key==='runegate')return drawRuneGate(c,x,y);return _dp.apply(this,arguments)}}
if(window.WA&&WA.props&&!WA.props.runegate){const m=WA.props.menhir;WA.props.runegate=[m[0],m[1],m[2],m[3],m[4],m[5]]}
