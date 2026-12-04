/* ---- Görevler ---- */
const habTxt=en=>{if(!G.W||!G.W.hab)return '';const L=G.W.hab.filter(h=>(en.includes(h.type)||en.includes(h.sub))&&h.rn).map(h=>h.rn);return L.length?' — <span class="ok">'+[...new Set(L)].slice(0,3).join(', ')+'</span>':''};
const qGoal=id=>{const q=QS[id];if(q.kind==='ev')return (QEV[q.ev]||q.ev)+' ×'+q.n;if(q.kind==='col')return q.mat+' ×'+q.n+' <small class="mt">('+q.en.map(k=>EN[k].n.split(',')[0]).join(' / ')+' düşürür, şans %'+Math.round(q.chance*100)+')</small>'+(q.z===G.zi?habTxt(q.en):'');if(q.kind==='chest')return 'Bu bölgede sandık aç ×'+q.n;return q.en.length>4?'Bölgenin yaratıkları ×'+q.n:q.en.map(k=>EN[k].n.split(',')[0]).join(' / ')+' ×'+q.n+(q.z===G.zi?habTxt(q.en):'')};
const qShort=id=>{const q=QS[id];if(q.kind==='ev')return (QEV[q.ev]||q.ev);return q.kind==='col'?q.mat:q.kind==='chest'?'Sandık':q.en.length>2?'Bölge yaratıkları':q.en.map(k=>EN[k].n.split(',')[0]).join(' / ')};
const qGold=q=>Math.round((20+q.lv*14)*q.gf);
function qReward(q){return fmtN(Math.round(need(q.lv)*q.xpf))+' TP, '+fmtN(qGold(q))+' altın'+(q.item?', <span style="color:'+RAR[q.item].c+'">'+RAR[q.item].n+' eşya</span>':'')+(q.summon?', Ruh: '+SUMMON[q.summon].n:'')+(q.ally?', yoldaş: '+ALLY[q.ally].n:'')}
function qCard(id,btn){const q=QS[id],p=G.p,s=p.q[id];let h='<div class="qcard'+(s?'':' new')+'"><h6>'+q.t+' <small class="mt">· '+ZONES[q.z].name+' · Sv '+q.lv+'</small></h6><p>'+q.tx+'</p>';
 if(s)h+='<div class="qbar"><i style="width:'+Math.min(100,s.n/q.n*100)+'%"></i><span>'+Math.min(s.n,q.n)+' / '+q.n+'</span></div>';else h+='<p class="mt">Hedef: '+qGoal(id)+'</p>';
 h+='<div class="rw">Ödül: '+qReward(q)+'</div>'+(btn||'')+'</div>';return h}
function renderQuest(){
 const p=G.p;let h=dailyHTML();const act=Object.keys(p.q);
 if(!act.length)h+='<p class="mt">Aktif görevin yok. Kamplardaki NPC\'lerin üstündeki sarı ünlem işaretini ara.</p>';
 act.sort((a,b)=>(QS[a].z!==G.zi)-(QS[b].z!==G.zi)||QS[a].z-QS[b].z);let lastZ=-1;
 act.forEach(id=>{const q=QS[id];if(q.z!==lastZ){lastZ=q.z;h+='<h5 class="qz">'+(q.z===G.zi?'Bu bölge — ':'')+ZONES[q.z].name+'</h5>'}
  const ab=G.abQ===id?'<button class="btn sm bad" data-act="abandon:'+id+':ok">Emin misin? Bırak</button> <button class="btn sm" data-act="abandon:x">Vazgeç</button>':'<button class="btn sm ghost" data-act="abandon:'+id+'">Görevi Bırak</button>';
  h+=qCard(id,(qReady(id)?'<p class="ok">Teslim etmek için '+(Zn=>Zn.npcs.find(n=>n.id===q.npc)||{n:'görev vereni'})(ZONES[q.z]).n+' ile konuş.</p>':'')+'<div class="qab">'+ab+'</div>')});
 const avail=Object.keys(QS).filter(id=>QS[id].z===G.zi&&qAvail(id)).length;
 h+='<p class="mt">Bu bölgede alınabilecek görev: '+avail+' · Tamamlanan: '+p.qdone.length+' / '+Object.keys(QS).length+'</p>';$('questBody').innerHTML=h;
}
/* ---- Başarımlar ---- */
const ACH=[
 ['z6','Gezgin',p=>p.visited.length>=6,'6 bölgeye ayak bas'],['z16','Kâşif',p=>p.visited.length>=16,'16 bölgeye ayak bas'],['zall','Haritacı',p=>p.visited.length>=ZONES.length,'Tüm bölgeleri gez'],
 ['sk12','Öğrenci',p=>Object.keys(p.sk).length>=12,'12 yetenek öğren'],['sk30','Bilge',p=>Object.keys(p.sk).length>=30,'30 yetenek öğren'],
 ['g1','İlk Çağrı',p=>(p.gpulls||0)>=1,'Yıldız Sunağı\'nda çağırma yap'],['g5s','Efsane Çağıran',p=>Object.keys(p.allies).some(id=>ALLY[id].rar>=5),'Bir 5★ yoldaş kazan'],['g6s','Tanrıların Gözdesi',p=>Object.keys(p.allies).some(id=>ALLY[id].rar>=6),'Bir 6★ yoldaş kazan'],['gasc','Yükseliş',p=>Object.values(p.allies).some(a=>(a.asc||0)>=5),'Bir yoldaşı ✦5\'e yükselt'],['g20','Kalabalık Ordu',p=>Object.keys(p.allies).length>=20,'20 farklı yoldaş topla'],
 ['pz1','Mühür Kırıcı',p=>Object.keys(p.puz||{}).length>=1,'Bir Kadim Mühür çöz'],['pz10','Bilmece Ustası',p=>Object.keys(p.puz||{}).length>=10,'10 Kadim Mühür çöz'],['pz30','Kadim Bilge',p=>Object.keys(p.puz||{}).length>=30,'30 Kadim Mühür çöz'],
 ['dg1','Zindan Kaşifi',p=>(p.dgN||0)>=1,'Bir zindanı tamamla'],['dg10','Zindan Efendisi',p=>(p.dgN||0)>=10,'10 zindan tamamla'],['tw10','Kule Tırmanıcısı',p=>(p.towerBest||0)>=10,'Sonsuz Kule\'de 10. kata ulaş'],['tw25','Bulutların Üstü',p=>(p.towerBest||0)>=25,'Sonsuz Kule\'de 25. kata ulaş'],['tw50','Kulenin Efendisi',p=>(p.towerBest||0)>=50,'Sonsuz Kule\'de 50. kata ulaş'],
 ['leg1','Efsane Taşıyıcı',p=>Object.keys(p.lfx||{}).length>=1,'Efsanevi etkili bir eşya kuşan'],['leg3','Efsaneler Ordusu',p=>Object.keys(p.lfx||{}).length>=3,'3 farklı efsanevi etkiyi aynı anda kuşan'],
 ['cr10','Zanaatkâr',p=>Object.values(p.prof||{}).some(x=>x.lv>=10),'Bir zanaatta 10. seviyeye ulaş'],['cr30','Usta Zanaatkâr',p=>Object.values(p.prof||{}).some(x=>x.lv>=30),'Bir zanaatta 30. seviyeye ulaş'],['inv1','Savunucu',p=>(p.invN||0)>=1,'Bir istilayı püskürt'],['inv10','Bölgenin Kalkanı',p=>(p.invN||0)>=10,'10 istilayı püskürt'],
 ['reac50','Element Ustası',p=>(p.reacN||0)>=50,'50 element tepkisi tetikle'],['tal25','Ağacın Kökü',p=>talSpent(p)>=25,'Yetenek ağacına 25 puan harca'],['dly7','Sadık Kahraman',p=>(p.dailyN||0)>=7,'7 gün tüm günlük görevleri bitir'],
 ['vs10','Manzara Avcısı',p=>Object.keys(p.vistas||{}).length>=10,'10 manzara noktası keşfet'],
 ['fish1','Oltacı',p=>(p.fishN||0)>=1,'İlk balığını tut'],['fishL','Efsanevi Av',p=>(p.fishLeg||0)>=1,'Efsanevi bir balık tut'],['mnt','Yolların Efendisi',p=>(p.mounts||[]).length>=1,'Bir binek edin'],['ms100','Avcı Ustası',p=>mTotal(p)>=100,'100 Av Ustalığı yıldızı topla'],
 ['rich','Zengin',p=>p.gold>=100000,'Aynı anda 100.000 altına sahip ol'],['bty','Kelle Avcısı',p=>(p.btyN||0)>=25,'25 ödül sözleşmesi tamamla'],
 ['k100','Avcı',p=>p.kills>=100,'100 yaratık yen'],['k1000','Katliamcı',p=>p.kills>=1000,'1000 yaratık yen'],['k5000','Efsanevi Avcı',p=>p.kills>=5000,'5000 yaratık yen'],
 ['b1','İlk Zafer',p=>Object.keys(p.bossK).length>=1,'İlk bossu yen'],['b8','Fatih',p=>Object.keys(p.bossK).length>=8,'8 bölge bossu yen'],['b24','Eldoria\'nın Kurtarıcısı',p=>Object.keys(p.bossK).length>=ZONES.length,'Tüm bossları yen'],
 ['r1','Nadir Avcısı',p=>Object.keys(p.rareK).length>=1,'Bir nadir yaratık yen'],['r10','Efsane Koleksiyoncusu',p=>Object.keys(p.rareK).length>=10,'10 farklı nadir yaratık yen'],
 ['wb','Gizemin Peşinde',p=>Object.keys(p.wbK).length>=1,'Gizli bir dünya bossu yen'],['wb4','Dünya Kıyıcı',p=>Object.keys(p.wbK).length>=4,'Tüm gizli bossları yen'],
 ['e10','Usta Demirci',p=>SLOTS.some(s=>p.eq[s]&&p.eq[s].enh>=10),'Bir eşyayı +10 yap'],['e15','Efsane Ocağı',p=>SLOTS.some(s=>p.eq[s]&&p.eq[s].enh>=15),'Bir eşyayı +15 yap'],
 ['leg','Efsane Taşıyıcı',p=>maxRarity(p)>=4,'Efsanevi bir eşya kuşan'],['myt','Mitik',p=>maxRarity(p)>=5,'Mitik bir eşya kuşan'],['set','Takım Ruhu',p=>Object.keys(SETS).some(k=>setCount(p,k)>=4),'Bir seti tamamla'],
 ['sub','Yolunu Bulan',p=>!!p.sub,'Alt sınıf seç'],['awk','Uyanmış',p=>!!p.awk,'Uyanışa ulaş'],['q50','Yardımsever',p=>p.qdone.length>=50,'50 görev tamamla'],['q150','Halkın Kahramanı',p=>p.qdone.length>=150,'150 görev tamamla'],
 ['lv50','Yarı Yol',p=>p.lvl>=50,'Seviye 50'],['lv100','Ölümsüz Efsane',p=>p.lvl>=100,'Seviye 100'],['allies','Kardeşlik',p=>Object.keys(p.allies).length>=6,'6 yoldaş topla']];
const ACHR={sh24:[4,'Gökyüzü Taç Mücevheri'],vs10:[3,'Gezginin Dürbünü'],fishL:[4,'Efsanevi Olta'],ms100:[4,'Avcı Ustasının Pelerini'],cr30:[3,'Usta Zanaatkârın Önlüğü'],inv10:[4,'Bölge Kalkanı'],reac50:[3,'Element Ustasının Yüzüğü'],dly7:[3,'Sadakat Nişanı'],dg1:[2,'Zindan Fenerinin Halkası'],dg10:[4,'Zindan Efendisinin Zırhı'],tw10:[3,'Kule Tırmanıcısının Çizmesi'],tw25:[4,'Bulut Yürüyücüsünün Pelerini'],tw50:[5,'Kulenin Mührü'],leg3:[3,'Efsane Avcısının Gözü'],pz1:[1,'Mühürcünün Yüzüğü'],pz10:[3,'Bilmece Ustasının Tacı'],pz30:[4,'Kadim Bilgenin Gözü'],g1:[1,'Çağırıcının Yüzüğü'],g5s:[3,'Yıldız Tozu Pelerini'],g20:[3,'Komutanın Sancağı'],gasc:[4,'Yükselişin Tacı'],g6s:[4,'Tanrısal Lütuf'],z6:[1,'Yolcunun Çizmesi'],sk12:[1,'Çırağın Defteri'],z16:[3,'Kâşifin Pusulası'],sk30:[3,'Bilgenin Mührü'],rich:[3,'Altın Kral Yüzüğü'],bty:[3,'Kelle Avcısının Nişanı'],zall:[4,'Haritacının Gözü'],k100:[1,'Avcının Mührü'],b1:[1,'İlk Zaferin Nişanı'],r1:[2,'Nadir Avcının Tılsımı'],sub:[2,'Yol Bulanın Pelerini'],lv50:[3,'Yarı Yolun Yemini'],k1000:[3,'Katliamcının Dişi'],b8:[3,'Fatihin Tacı'],q50:[3,'Halkın Minneti'],e10:[3,'Örsün Gururu'],leg:[3,'Efsane Arayıcısı'],set:[3,'Birliğin Halkası'],allies:[3,'Kardeşlik Yemini'],wb:[4,'Gizemin Anahtarı'],r10:[4,'Koleksiyoncunun Gözü'],k5000:[4,'Bin Ölümün Efendisi'],q150:[4,'Kahramanın Mirası'],awk:[4,'Uyanışın Kanadı'],e15:[4,'Efsane Ocağının Közü'],myt:[4,'Mitik Yankı'],lv100:[5,'Ölümsüzün Yemini'],wb4:[5,'Dünya Kıyıcının Hükmü'],b24:[5,'Eldoria\'nın Kurtarıcısı']};
function checkAch(){const p=G.p;if(!p)return;for(const [id,n,f,d] of ACH)if(!p.ach[id]&&f(p)){p.ach[id]=Date.now();sfx('fanfare-ach',.7);banner('★ '+n,'Başarım kazanıldı!');feed('<b class="rare">Başarım:</b> '+n+' — '+d,1);p.gold+=50+p.lvl*20;if(ACHR[id]&&ACHR[id][0]>=3)gGrant(ACHR[id][0]-2,'zor başarım');
 const R=ACHR[id];if(R){const it=genItem(p.lvl+1,R[0],pick(SLOTS),p.cls,{name:R[1]});it.unique=1;it.st.xp=(it.st.xp||0)+R[0]*2;giveItem(it);feed('Başarım ödülü: <span style="color:'+RAR[it.rar].c+'">'+it.name+'</span>',1)}}}
function refreshUI(){syncCol();
 if(!G.p)return;renderTracker();
 if($('pInv').classList.contains('open'))renderInv();
 if($('pQuest').classList.contains('open'))renderQuest();
 if($('pNpc').classList.contains('open'))renderNpc();
 if($('pWorld').classList.contains('open'))renderWorld();
 if($('pBes').classList.contains('open'))renderBes();
 if($('pTeam').classList.contains('open'))renderTeam();
 if($('pSkills').classList.contains('open'))renderSkills();
 if($('pAch').classList.contains('open'))renderAch();
 if($('pMap').classList.contains('open'))renderMap();
 buildBar();
}
/* ---- Ödül Panosu ve Şeref Nişanı ---- */
function genBounties(){const p=G.p,Z=G.Z,L=[],ms=Z.mons;
 const mk=(kind,o)=>Object.assign({id:'b'+Math.random().toString(36).slice(2,7),kind,prog:0},o);
 const a=pick(ms),b=pick(ms.filter(x=>x!==a)),c=pick(ms.filter(x=>EN[x].mat));
 L.push(mk('kill',{en:[a],n:ri(10,16),tok:2,t:'Av Sözleşmesi: '+EN[a].n}));
 L.push(mk('kill',{en:[b,a],n:ri(18,25),tok:3,t:'Temizlik: '+EN[b].n.split(',')[0]+' ve '+EN[a].n.split(',')[0]}));
 if(c)L.push(mk('col',{mat:EN[c].mat[0],en:[c],n:ri(5,8),tok:3,t:'Malzeme Siparişi: '+EN[c].mat[0]}));
 L.push(mk('elite',{n:ri(2,3),tok:4,t:'Elit Avı: bu bölgede elit yaratıklar'}));
 if(Math.random()<.5)L.push(mk('rare',{n:1,tok:8,t:'Efsane Avı: bölgenin nadir yaratığı'}));
 p.bounty={zi:G.zi,list:L,t:Date.now()}}
const BOUNTYSHOP=[['stone','Güçlendirme Taşı ×3',2],['dust','Şans Tozu',5],['charm','Koruma Tılsımı',12],['elixir','Kutsal Su',6],['epic','Destansı Sınıf Eşyası',25],['leg','Efsanevi Sınıf Eşyası',80]];
/* ---------- 6) GÜNLÜK GÖREVLER ---------- */
const DAILYP=[['kill','Yaratık avı: 30 yaratık yen',30],['elite','Elit avcısı: 3 elit yen',3],['gather','Toplayıcı: 10 kez toplama yap',10],['craft','Zanaatkâr: 3 şey üret',3],['puz','Bilge: 1 Kadim Mühür çöz',1],['rift','Kapı yolcusu: zindan/kulede 3 kat temizle',3],['inv','Savunucu: 1 istilayı püskürt',1],['reac','Element ustası: 10 element tepkisi',10],['night','Gece avcısı: gece 8 yaratık yen',8]];
const todayKey=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function dailyEnsure(){const p=G.p;if(!p)return;if(p.daily&&p.daily.day===todayKey())return;const pool=DAILYP.slice().sort(()=>Math.random()-.5).filter(d=>d[0]!=='inv'||p.lvl>=5).slice(0,3);p.daily={day:todayKey(),list:pool.map(d=>({k:d[0],t:d[1],n:d[2],prog:0,done:0})),all:0}}
function dailyAdd(k,n){const p=G.p;if(!p)return;dailyEnsure();for(const d of p.daily.list)if(d.k===k&&!d.done){d.prog=Math.min(d.n,d.prog+n);if(d.prog>=d.n){d.done=1;const g=Math.round(80+p.lvl*p.lvl*1.5);p.gold+=g;addMat('Şeref Nişanı',2);toast('Günlük görev tamam: '+d.t+' (+'+fmtN(g)+' altın, +2 Şeref Nişanı)',true);sfx('fanfare-short',.5)}}
 if(!p.daily.all&&p.daily.list.every(d=>d.done)){p.daily.all=1;gGrant(2,'tüm günlük görevler');banner('Günlük görevler tamam!','+2 Yıldız Kristali');p.dailyN=(p.dailyN||0)+1}}
function dailyHTML(){const p=G.p;dailyEnsure();return '<div class="daily"><h5>Günlük Görevler <small class="mt">(her gün yenilenir · hepsine +2 Yıldız Kristali)</small></h5>'+p.daily.list.map(d=>'<div class="dq'+(d.done?' ok':'')+'"><b>'+(d.done?'✔ ':'')+d.t+'</b><span>'+d.prog+' / '+d.n+'</span><i style="width:'+Math.round(d.prog/d.n*100)+'%"></i></div>').join('')+'</div>'}
/* ---------- 5) AV USTALIĞI ---------- */
const MSTEP=[10,50,150];
const mStars=k=>{const b=G.p.bes[k];const n=b?b.k:0;return MSTEP.filter(x=>n>=x).length};
function mTotal(p){let s=0;for(const k in (p.bes||{})){const n=p.bes[k].k||0;s+=MSTEP.filter(x=>n>=x).length}return s}
const mBonus=p=>Math.min(.2,mTotal(p)*.0015);
{const _r=recalc;recalc=function(p){_r(p);const b=mBonus(p);if(b>0){p.atk=Math.round(p.atk*(1+b));p.goldB=(p.goldB||0)+b*150}}}
/* ---------------- 5) ÖDÜL PANOSU & ŞEREF NİŞANI TAKASI (yeni arayüz) ---------------- */
BOUNTYSHOP.push(['look','Görünüm Sandığı',15]);
const BSDESC={stone:'Eşya güçlendirmede kullanılır',dust:'Güçlendirme başarı şansı +%10',charm:'+7 üstü basmada eşyanın düşmesini engeller',elixir:'Savaşta takımı tamamen yeniler',
 epic:'Sınıfına uygun destansı eşya',leg:'Sınıfına uygun efsanevi eşya',look:'Gardıroba bulunmamış bir görünüm ekler'};
const BSICO={stone:'Güçlendirme Taşı',dust:'Şans Tozu',charm:'Koruma Tılsımı',elixir:null,epic:null,leg:null,look:null};
const BKIND={kill:['Av','#e8a060'],col:['Sipariş','#7bc0e0'],elite:['Elit','#c07cff'],rare:['Efsane','#ffae3a']};
function bountyHTML(){const p=G.p;if(!p.bounty||p.bounty.zi!==G.zi||Date.now()-p.bounty.t>20*60*1000)genBounties();syncCol();const B=p.bounty,tok=p.mats['Şeref Nişanı']||0,tab=G.bTab||'ctr';
 const left=Math.max(0,20*60*1000-(Date.now()-B.t)),mm=Math.ceil(left/60000);
 let h='<div class="bhead"><div class="tabs"><button class="tab'+(tab==='ctr'?' on':'')+'" data-act="btab:ctr">Sözleşmeler</button><button class="tab'+(tab==='shop'?' on':'')+'" data-act="btab:shop">Nişan Takası</button></div>'+
  '<div class="btok">'+icoHTML(matIcon('Şeref Nişanı'),26)+'<b>'+tok+'</b><small>Şeref Nişanı</small></div></div>';
 if(tab==='ctr'){h+='<p class="bsub">Yeni sözleşmeler <b>'+mm+' dk</b> sonra ya da bölge değişince gelir.</p><div class="bgrid">';
  for(const b of B.list){const ok=b.prog>=b.n,K=BKIND[b.kind]||['İş','#ccc'],pr=Math.min(1,b.prog/b.n);
   h+='<div class="bcard'+(b.done?' done':ok?' ready':'')+'" style="--bc:'+K[1]+'"><span class="btag">'+K[0]+'</span><b>'+esc((t=>t.charAt(0).toLocaleUpperCase('tr')+t.slice(1))(b.t.replace(/^[^:]+:\s*/,'')))+'</b>'+
    '<div class="bbar"><i style="width:'+(pr*100)+'%"></i><span>'+Math.min(b.prog,b.n)+' / '+b.n+'</span></div>'+
    '<div class="bfoot"><span class="brw">'+icoHTML(matIcon('Şeref Nişanı'),18)+'×'+b.tok+'</span>'+(b.done?'<em>Teslim edildi</em>':'<button class="btn sm'+(ok?' gold':'')+'" data-act="bturn:'+b.id+'"'+(ok?'':' disabled')+'>Teslim et</button>')+'</div></div>'}
  return h+'</div>'}
 h+='<div class="bgrid shop">';
 for(const [k,n,c] of BOUNTYSHOP){const ic=BSICO[k]?icoHTML(matIcon(BSICO[k]),40):k==='elixir'?icoHTML(POTICON.elixir,40):k==='look'?'<i class="bsi look">✦</i>':icoHTML('ring_gold',40);const can=tok>=c;
  h+='<button class="bscard r'+(k==='leg'?5:k==='epic'?3:k==='look'?4:1)+(can?'':' no')+'" data-act="btok:'+k+'"><span class="bsic">'+ic+'</span><b>'+n+'</b><small>'+(BSDESC[k]||'')+'</small><span class="bcost">'+icoHTML(matIcon('Şeref Nişanı'),16)+c+'</span></button>'}
 return h+'</div>'}
/* ---------------- 30) YARATIK REHBERİ: bölge bölge ---------------- */
function besZoneList(zi){const Z=ZONES[zi];const L=[];const add=(k,tag)=>{if(EN[k]&&!L.some(x=>x[0]===k))L.push([k,tag])};
 Z.mons.forEach(k=>add(k,''));(Z.rare||[]).forEach(k=>add(k,'rare'));(Z.fbs||[]).forEach(f=>add(f.key,'fb'));add(Z.boss,'boss');(NGPOOL[Z.theme]||[]).forEach(t=>add('ng_'+t,'night'));return L}
function renderBes(){const p=G.p;p.bes=p.bes||{};const zi=G.besZ!=null?G.besZ:G.zi;const seenN=k=>p.bes[k]&&(p.bes[k].seen||p.bes[k].k);
 let h='<div class="besw"><div class="besz"><div class="bsum"><b>'+mTotal(p)+' ★</b><small>Av Ustalığı · +%'+(mBonus(p)*100).toFixed(1)+' saldırı</small></div>';
 ZONES.forEach((Z,i)=>{const L=besZoneList(i),n=L.filter(x=>seenN(x[0])).length,vis=(p.visited||[]).includes(i)||i===G.zi;
  h+='<button class="bzb'+(i===zi?' on':'')+(vis?'':' lock')+'" data-act="besz:'+i+'"><b>'+(vis?Z.name:'???')+'</b><small>Sv '+Z.lv[0]+'–'+Z.lv[1]+' · '+n+'/'+L.length+'</small><i style="width:'+(n/L.length*100)+'%"></i></button>'});
 h+='</div><div class="besr"><h4>'+ZONES[zi].name+' <small>'+ZONES[zi].lore+'</small></h4>';
 const groups=[['','Bölge yaratıkları'],['night','☾ Gece yaratıkları'],['rare','★ Nadir yaratıklar'],['fb','☠ Saha bossları'],['boss','♛ Bölge bossu']];
 for(const [tag,title] of groups){const L=besZoneList(zi).filter(x=>x[1]===tag);if(!L.length)continue;h+='<h5>'+title+'</h5><div class="besg2">';
  for(const [k] of L){const d=EN[k],b=p.bes[k]||{},seen=seenN(k),known=(b.k||0)>=1||b.sc,st=mStars(k);
   h+='<div class="bc2'+(seen?'':' unk')+(tag?' t_'+tag:'')+'"><canvas width="96" height="96" data-bes2="'+k+'"></canvas><div class="bci"><b>'+(seen?d.n:'???')+'</b>'+
    (seen?'<span class="bst">'+'★'.repeat(st)+'<i>'+'☆'.repeat(3-st)+'</i></span><small>Yenilen: '+(b.k||0)+(d.mat?' · '+d.mat[0]:'')+'</small><div class="bwr"><span>Zayıf</span>'+(known?((d.weak||[]).map(e=>pxi(e)).join('')||'—'):'?')+'<span>Dirençli</span>'+(known?((d.res||[]).map(e=>pxi(e)).join('')||'—'):'?')+'</div>':'<small>Henüz karşılaşmadın</small>')+'</div></div>'}
  h+='</div>'}
 $('besBody').innerHTML=h+'</div></div>';
 $$('#besBody canvas[data-bes2]').forEach(cn=>{const d=EN[cn.dataset.bes2],g=cn.getContext('2d'),seen=seenN(cn.dataset.bes2);monPre(d).then(()=>{const s=Math.min(1.6,80/Math.max(monH(d,1),monW(d,1)));g.clearRect(0,0,96,96);drawMon(g,d,48,90,s,-1,{t:0});if(!seen){g.save();g.globalCompositeOperation='source-atop';g.fillStyle='#0a0c14';g.fillRect(0,0,96,96);g.restore()}}).catch(()=>{})})}
/* ---------------- 32) BAŞARIMLAR: kategoriler ve madalyalar ---------------- */
const ACHC=[['all','Tümü'],['kesif','Keşif',/^(z\d|zall|vs10|mnt)/],['savas','Savaş',/^(k\d|b\d|b24|r\d|wb|inv|reac|ms100|bty)/],['gelisim','Gelişim',/^(sk\d|lv|sub|awk|tal|e1|leg|myt|set|rich)/],['yoldas','Yoldaşlar',/^(g\d|g5s|g6s|gasc|g20|allies)/],['zanaat','Zanaat ve Macera',/^(cr|fish|pz|dg|tw|dly|q\d)/]];
function renderAch(){const p=G.p,cat=G.achCat||'all',got=Object.keys(p.ach).length,tot=ACH.length,pct=Math.round(got/tot*100);
 const inCat=(id,c)=>c==='all'||(ACHC.find(x=>x[0]===c)[2]||/./).test(id);
 let h='<div class="achh"><div class="achring" style="--p:'+pct+'"><b>'+got+'</b><small>/ '+tot+'</small></div><div><b class="achtt">Kahramanlık Defteri</b><p class="mt">Her başarım altın verir; zor olanlar ayrıca benzersiz bir eşya ve Yıldız Kristali kazandırır.</p></div></div>';
 h+='<div class="tabs sm">'+ACHC.map(([k,n])=>{const L=ACH.filter(a=>inCat(a[0],k));return '<button class="tab'+(cat===k?' on':'')+'" data-act="achcat:'+k+'">'+n+' <small>'+L.filter(a=>p.ach[a[0]]).length+'/'+L.length+'</small></button>'}).join('')+'</div><div class="achg2">';
 const L=ACH.filter(a=>inCat(a[0],cat)).sort((a,b)=>(!!p.ach[b[0]])-(!!p.ach[a[0]]));
 for(const [id,n,f,d] of L){const g=p.ach[id],R=ACHR[id];h+='<div class="ac2'+(g?' got':'')+'"'+(R?' style="--rc:'+RAR[R[0]].c+'"':'')+'><i class="medal">'+(g?'★':'☆')+'</i><div><b>'+n+'</b><small>'+d+'</small>'+(R?'<small class="rw">Ödül: '+R[1]+'</small>':'')+(g?'<small class="dt">'+new Date(g).toLocaleDateString('tr-TR')+'</small>':'')+'</div></div>'}
 $('achBody').innerHTML=h+'</div>'}
/* ---------- 6) GÖREV YENİLEMESİ ---------- */
// tecrübe düşük, görev sayısı yüksek: hızlı geçiş yerine bölgeyi yaşamak
for(const id in QS){const q=QS[id];if(q._x9)continue;q._x9=1;q.xpf=+(q.xpf*(q.boss?.6:.45)).toFixed(3)}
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
{const _et=exploreTick;exploreTick=function(){const p=G.p,b=p&&p.vistas?Object.keys(p.vistas).length:0;const r=_et.apply(this,arguments);if(p&&p.vistas&&Object.keys(p.vistas).length>b)qEv('vista',1);return r}}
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
/* ---------- 6) KERVANLAR ---------- */
QEV.caravan='Bir kervanı köye ulaştır';
/* ---------- 6) ÖDÜL PANOSU: daha çok sözleşme ve takas ---------- */
{const _gb=genBounties;genBounties=function(){_gb.apply(this,arguments);try{const p=G.p,Z=G.Z,ms=Z.mons,L=p.bounty.list;const mk=(kind,o)=>Object.assign({id:'b'+Math.random().toString(36).slice(2,7),kind,prog:0},o);
 const a=pick(ms),c=pick(ms);L.push(mk('kill',{en:[a],n:ri(30,40),tok:5,t:'Büyük Av: '+EN[a].n}));L.push(mk('kill',{en:ms.slice(),n:ri(45,60),tok:7,t:'Bölge Temizliği: her türden yaratık'}));
 const cm=ms.filter(x=>EN[x].mat);if(cm.length){const d=pick(cm);L.push(mk('col',{mat:EN[d].mat[0],en:[d],n:ri(10,14),tok:5,t:'Büyük Sipariş: '+EN[d].mat[0]}))}
 L.push(mk('elite',{n:ri(5,7),tok:9,t:'Elit Avcısı: güçlü yaratıkları avla'}));if(!L.some(b=>b.kind==='rare'))L.push(mk('rare',{n:1,tok:10,t:'Efsane Avı: bölgenin nadir yaratığı'}))}catch(e){}}}
BOUNTYSHOP.push(['gem','Rastgele Mücevher',8],['pick3','Usta Maymuncuk ×3',4],['xpscroll','Bilgelik Parşömeni',10],['set','Setli Destansı Eşya',45],['talent','Kadim Bilgi (+1 yetenek puanı)',60]);
Object.assign(BSDESC,{gem:'Bölge seviyesinde rastgele bir mücevher',pick3:'Kilit açarken +1 maymuncuk hakkı verir',xpscroll:'30 dk +%25 tecrübe (iksir yuvası)',set:'Sınıfına uygun, bölge seviyesinde destansı eşya',talent:'Kalıcı +1 yetenek puanı (en fazla 5 kez)',look:'Rastgele bir görünüm kilidi'});
/* ---------- 11) KERVAN: rastgele harita olayı ---------- */
QEV.caravan='Bir kervanı koruyup hedefine ulaştır';
