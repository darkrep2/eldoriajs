/* ================= Oyun eylemleri ================= */
function syncCol(){const p=G.p;if(!p)return;for(const id in p.q){const q=QS[id];if(q&&q.kind==='col')p.q[id].n=Math.min(q.n,p.mats[q.mat]||0)}
 if(p.bounty)for(const b of p.bounty.list)if(b.kind==='col'&&!b.done)b.prog=Math.min(b.n,p.mats[b.mat]||0)}
const qReady=id=>{const s=G.p.q[id],q=QS[id];if(s&&q&&q.kind==='col')s.n=Math.min(q.n,G.p.mats[q.mat]||0);return s&&s.n>=q.n};
const qAvail=id=>{const q=QS[id],p=G.p;return !p.q[id]&&!p.qdone.includes(id)&&(!q.pre||p.qdone.includes(q.pre))&&p.lvl>=q.min&&!(q.ally&&p.allies[q.ally])};
function acceptQ(id){G.p.q[id]={n:0};syncCol();toast('Görev alındı: '+QS[id].t);blip(660);renderTracker();openNpc(G.openNpc);saveGame()}
function turnQ(id){
 const p=G.p,q=QS[id];if(!qReady(id))return;
 delete p.q[id];p.qdone.push(id);if(q.kind==='col')p.mats[q.mat]=Math.max(0,(p.mats[q.mat]||0)-q.n);const xp=Math.round(need(q.lv)*q.xpf),g=Math.round((40+q.lv*30)*q.gf);p.gold+=g;
 if(q.item){const it=genItem(q.lv+2,q.item,undefined,p.cls);giveItem(it);setTimeout(()=>toast('Ödül: <span style="color:'+RAR[it.rar].c+'">'+it.name+'</span>',true),300)}
 
 if(q.ally&&!p.allies[q.ally]){const s=allyStats(q.ally,p.lvl);p.allies[q.ally]={hp:s.maxHp,mp:s.maxMp};if(p.team.length<allySlots(p))p.team.push(q.ally);setTimeout(()=>toast(ALLY[q.ally].n+' takımına katıldı!'),900)}
 toast('Görev tamamlandı: '+q.t+' (+'+fmtN(xp)+' XP, +'+fmtN(g)+' altın)');sfx('fanfare-quest');addXp(xp);
 if(id==='q15_m6'&&!G.won){G.won=true;closeAll(true);$('pWin').classList.add('open')}
 recalc(p);renderTracker();openNpc(G.openNpc);saveGame();
}
async function equip(it){
 const p=G.p;if(p.lvl<it.req){toast('Gereken seviye: '+it.req);return}
 if(!canUse(it,p)){toast('Bu eşya '+CLS[it.cls].name+' sınıfına ait; sen kullanamazsın.');return}
 const i=p.bag.indexOf(it);if(i<0)return;const old=p.eq[it.slot];p.eq[it.slot]=it;p.bag.splice(i,1);if(old){gemNote(stripGems(old));p.bag.push(old)}
 G.selItem={where:'eq',slot:it.slot};recalc(p);sfx('mace',.5);await refreshPlayerSprite();refreshUI();saveGame();
}
async function unequip(slot){const p=G.p,it=p.eq[slot];if(!it)return;if(slot==='weapon'){toast('Silahsız kalamazsın');return}if(p.bag.length>=bagMax(p)){toast('Çanta dolu');return}gemNote(stripGems(it));p.bag.push(it);p.eq[slot]=null;G.selItem={where:'bag',id:it.id};recalc(p);await refreshPlayerSprite();refreshUI();saveGame()}
function sellItem(it){const p=G.p,i=p.bag.indexOf(it);if(i<0)return;p.bag.splice(i,1);gemNote(stripGems(it));p.gold+=sellPrice(it);sfx('gold',.6);if(G.selItem&&G.selItem.id===it.id)G.selItem=null;refreshUI();saveGame()}
function sellAll(maxR){const p=G.p;let g=0,n=0,gl=[];p.bag=p.bag.filter(it=>{if((maxR===9?!canUse(it,p)&&it.rar<=2:it.rar<=maxR&&canUse(it,p))&&!it.unique&&!it.enh){g+=sellPrice(it);n++;gl.push(...stripGems(it));return false}return true});p.gold+=g;if(n){sfx('gold');toast(n+' eşya satıldı (+'+fmtN(g)+' altın)')}gemNote(gl);refreshUI();saveGame()}
function buyItem(idx){const p=G.p,it=G.shop[idx];if(!it)return;if(p.gold<it.price){toast('Yeterli altının yok');return}if(p.bag.length>=bagMax(p)){toast('Çanta dolu');return}p.gold-=it.price;delete it.price;p.bag.push(it);G.shop.splice(idx,1);sfx('gold');toast(it.name+' satın alındı');refreshUI();saveGame()}
function buyPot(k,price){const p=G.p;if(p.gold<price){toast('Yeterli altının yok');return}p.gold-=price;p.pot[k]++;sfx('gold',.5);refreshUI();saveGame()}
function enhance(id){
 const p=G.p,it=findItem(id);if(!it||it.enh>=ENHMAX)return;const c=enhCost(it),ns=enhStones(it),M=p.mats;
 if(p.gold<c){toast('Yeterli altının yok');return}if((M['Güçlendirme Taşı']||0)<ns){toast(ns+' Güçlendirme Taşı gerekli');return}
 const useD=G.enhDust&&(M['Şans Tozu']||0)>0,useP=G.enhProt&&(M['Koruma Tılsımı']||0)>0&&it.enh>=7;
 p.gold-=c;M['Güçlendirme Taşı']-=ns;if(useD)M['Şans Tozu']--;
 if(Math.random()<enhChance(it,useD)){it.enh++;sfx('mace');toast('Başarılı! '+it.name+' +'+it.enh,it.enh>=10);if(it.enh>=12)feed('<b class="rare">Örs şarkı söylüyor:</b> '+esc(it.name)+' +'+it.enh,1)}
 else if(it.enh>=7){if(useP){M['Koruma Tılsımı']--;sfx('miss-2');toast('Başarısız — Koruma Tılsımı eşyayı korudu.')}else{it.enh--;sfx('miss-2');toast('Başarısız! Eşya +'+it.enh+' seviyesine düştü.')}}
 else{sfx('miss-2');toast('Güçlendirme başarısız oldu (eşya korunuyor).')}
 recalc(p);checkAch&&checkAch();refreshUI();saveGame();
}
function addStat(k,n){const p=G.p;n=Math.min(n||1,p.pts);if(n<=0)return;p.pts-=n;p.base[k]+=n;recalc(p);blip(700);refreshUI();saveGame()}
function warp(zi){const p=G.p;if(!nearWay()){toast('Sadece Işınlanma Kapısı\'nın yanından ışınlanabilirsin');return}if(!p.visited.includes(zi))return;closeAll(true);startTrans(zi,null);sfx('magic-faeriefire')}
function learnPs(id){const p=G.p,s=PSX[id];if(!s||p.ps[id])return;if(p.lvl<s.lv){toast('Seviye '+s.lv+' gerekli');return}const pr=psPrice(s);if(p.gold<pr){toast('Yeterli altının yok');return}p.gold-=pr;p.ps[id]=1;if(p.psl.length<psSlots(p))p.psl.push(id);recalc(p);sfx('magic-holy-1',.6);toast('Yeni pasif: '+s.n);refreshUI();saveGame()}
function togglePs(id){const p=G.p,i=p.psl.indexOf(id);if(i>=0)p.psl.splice(i,1);else{if(!p.ps[id])return;if(p.psl.length>=psSlots(p)){toast('Pasif yuvaların dolu');return}p.psl.push(id)}recalc(p);blip(600);refreshUI();saveGame()}
function toggleLoad(id){const p=G.p;const i=p.load.indexOf(id);if(i>=0)p.load.splice(i,1);else{if(!p.sk[id])return;if(p.load.length>=loadSlots(p)){toast('Tüm yetenek yuvaları dolu, önce birini çıkar');return}p.load.push(id)}blip(600);refreshUI();saveGame()}
function classQuest(v,v2){const p=G.p;
 if(v==='start'){p.cq={st:'kill',n:0};toast('Sınıf Ustalığı görevi başladı');}
 else if(v==='duel'){closeAll(true);const k='champ_'+p.cls;mkChampion(p);const e=makeMapEnemy(k,p.x+60,p.y,32,false);e.duel=1;G.enemies.push(e);startBattle(e,'player');return}
 else if(v==='pick'){if(!SUB[v2]||SUB[v2].cls!==p.cls)return;p.sub=v2;p.cq=null;for(const s of SK[p.cls].filter(s=>s.group===v2&&s.lv<=p.lvl).slice(0,1)){p.sk[s.id]=1;if(p.load.length<loadSlots(p))p.load.push(s.id)}recalc(p);refreshPlayerSprite();banner(SUB[v2].n,'Yeni yolun başladı!');sfx('fanfare-short');}
 else if(v==='awk'){closeAll(true);mkShadowTwin(p);const e=makeMapEnemy('shadowtwin',p.x+60,p.y,p.lvl+2,false);e.duel=1;G.enemies.push(e);startBattle(e,'player');return}
 refreshUI();saveGame()}
function mkChampion(p){const C=CLS[p.cls],L={warrior:['c_plate_steel','l_plate_steel','h_greathelm_steel','w_longsword','s_crusader','cape_red'],mage:['c_robe_purple','h_wizard_purple','m_diamond_gold','cape_purple'],ranger:['c_legion_silver','h_feather_black','b_great_steel','cape_forest'],rogue:['c_leather_black','h_hood_black','w_dagger','cape_black'],cleric:['c_chain','c_tabard_white','h_mail_steel','m_s_gold','s_roundsilver'],lancer:['c_plate_iron','h_armet_steel','sp_halberd','s_kitegray'],druid:['c_robe_forestgreen','m_crystal_green','cape_forest'],monk:['c_tabard_yellow','l_pants_maroon','br_gold'],bloodknight:['c_plate_iron','l_plate_iron','h_horned_steel','w_waraxe','cape_black'],shaman:['c_robe_forestgreen','h_hood_forest','m_gnarled_dark','cape_teal']}[p.cls];
 EN['champ_'+p.cls]={n:C.name+' Şampiyonu Valerian',L:{sex:p.cls==='mage'||p.cls==='druid'?'f':'m',skin:'light',hair:'long',hc:'platinum',eyes:'blue',vis:L},style:C.style==='shoot'?'shoot':C.style==='cast'?'cast':C.style==='thrust'?'thrust':'slash',sc:1.15,hp:4,atk:1.25,def:1.3,spd:13,xp:6,g:5,weak:[],res:[],a:[B1,ab('Usta Darbesi',1.6),ab('Usta Bariyeri',0,{tgt:'self',buff:[['defup',3]],w:1}),A.big('Son Ders','phys',['stun',.5,1])],duel:1}}
function mkShadowTwin(p){const L=JSON.parse(JSON.stringify(heroLook(p)));EN.shadowtwin={n:'Gölge İkizin',L,cf:'brightness(.35) saturate(.3) contrast(1.4)',style:CLS[p.cls].style==='shoot'?'shoot':CLS[p.cls].style==='cast'?'cast':CLS[p.cls].style==='thrust'?'thrust':'slash',sc:1.1,boss:1,hp:7,atk:1.45,def:1.4,spd:p.spd+3,xp:10,g:8,weak:['holy'],res:['dark'],acts:2,a:[B1,ab('Gölge Kopyası',1.8,{el:'dark'}),A.storm('Karanlık Yansıma','dark',['atkdn',.5,3]),A.big('Kendinle Yüzleş','dark',['stun',.5,1])],phase:{at:.5,msg:'Gölgen senin en karanlık anılarını kullanıyor!',atk:1.35,spd:3},duel:1}}
function usePotMap(k){
 const p=G.p;if(p.pot[k]<=0){toast('İksirin kalmadı');return}
 const pm=1+((p.pv&&p.pv.pot)||0);if(k==='hp'){if(p.hp>=p.maxHp){toast('Canın zaten dolu');return}p.pot.hp--;p.hp=Math.min(p.maxHp,p.hp+Math.round(p.maxHp*.45*pm))}
 else if(k==='mp'){if(p.mp>=p.maxMp){toast('Kaynağın zaten dolu');return}p.pot.mp--;p.mp=Math.min(p.maxMp,p.mp+Math.round(p.maxMp*.5))}else{p.pot[k]--;toast('Arındın')}
 sfx('potion');txt(p.x,p.y-60,k==='hp'?'+Can':'+Mana',k==='hp'?'#7be07b':'#7ab0ff',18);refreshUI();
}
function act(a){
 const parts=a.split(':'),k=parts[0],v=parts[1],v2=parts[2],p=G.p;
 if(k==='snd'){setMuted(!AUD.muted);$$('.sndBtn').forEach(b=>b.textContent=AUD.muted?'Ses: Kapalı':'Ses: Açık');return}
 if(k==='vol'){AUD.vol.music=+v;if(AUD.cur)AUD.cur.volume=AUD.muted?0:AUD.vol.music;saveAudio();return}
 if(TITLE_ACTS[k]){TITLE_ACTS[k](v);return}
 if(!p)return;
 switch(k){
  case 'inv':togglePanel('pInv');break;case 'skills':togglePanel('pSkills');break;case 'ach':togglePanel('pAch');break;
  case 'map':togglePanel('pMap');break;
  case 'crtab':case 'craft':case 'forge':craftAct(k,v,v2);break;
  case 'rcsel':case 'rcbuy':case 'rcraft':rcpAct(k,a.slice(k.length+1));break;
  case 'tal':case 'talreset':talAct(k,v);break;
  case 'sktab':G.skTab=v;renderSkills();break;
  case 'sksel':G.skSel=v;renderSkills();break;
  case 'skf':G.skF=v;renderSkills();break;
  case 'skm':{const r=p.sk[v]||0;p.skm=p.skm||{};const m=p.skm[v]=p.skm[v]||{};const sl=v2,opt=a.split(':')[3];if((sl==='a'&&r>=3)||(sl==='b'&&r>=5)){m[sl]=m[sl]===opt?null:opt;blip(600);saveGame()}renderSkills();break}
  case 'fishpull':fishPull();break;
  case 'mount':case 'mountbuy':mountAct(k,v);break;
  case 'ssel':case 'sselq':case 'sselgo':case 'msel':case 'mselq':case 'mselgo':sellSelAct(k,a.slice(k.length+1));break;
  case 'wfx':{let on=wxOn();try{localStorage.setItem('eld_wfx',on?'0':'1')}catch(e){}$$('.wfxBtn').forEach(b=>b.textContent='Hava efekti: '+(on?'Kapalı':'Açık'));break}
  case 'rift':riftAct(v,v2);break;
  case 'gemsel':case 'gemput':case 'gemout':case 'gemmerge':case 'sockadd':case 'gemall':case 'gemmergeall':case 'gemoutall':gemAct(k,v,v2);break;
  case 'abandon':if(v==='x'){G.abQ=null}else if(v2==='ok'&&p.q[v]){delete p.q[v];G.abQ=null;toast('Görev bırakıldı: '+QS[v].t+' (görev vereninden tekrar alabilirsin)');saveGame()}else G.abQ=v;refreshUI();break;
  case 'teamtab':G.teamTab=v;if(v!=='pull')G.lastPull=null;renderTeam();break;
  case 'teamf':G.teamF=+v;renderTeam();break;
  case 'gpull':if(p.lvl<GLVL){toast('Yıldız Sunağı Sv '+GLVL+'\'te açılır');break}if(v==='g')gachaPull(1,true);else gachaPull(+v);break;
  case 'gasc':gAscend(v);break;
  case 'bturn':{const b=p.bounty&&p.bounty.list.find(x=>x.id===v);if(b&&!b.done&&b.prog>=b.n){b.done=1;p.btyN=(p.btyN||0)+1;if(Math.random()<.15)gGrant(1,'sözleşme');checkAch();if(b.kind==='col')p.mats[b.mat]=Math.max(0,(p.mats[b.mat]||0)-b.n);const g=Math.round((30+G.Z.lv[1]*18)*b.tok*.6),xp=Math.round(need(p.lvl)*.04*b.tok);p.gold+=g;addMat('Şeref Nişanı',b.tok);addXp(xp);sfx('fanfare-short',.5);toast('Sözleşme tamamlandı: +'+fmtN(g)+' altın, +'+b.tok+' Şeref Nişanı');refreshUI();saveGame()}break}
  case 'btok':{const it=BOUNTYSHOP.find(x=>x[0]===v);if(!it||(p.mats['Şeref Nişanı']||0)<it[2])break;p.mats['Şeref Nişanı']-=it[2];
   if(v==='stone')addMat('Güçlendirme Taşı',3);else if(v==='dust')addMat('Şans Tozu',1);else if(v==='charm')addMat('Koruma Tılsımı',1);else if(v==='elixir')p.pot.elixir++;else{const x=genItem(p.lvl+1,v==='epic'?3:4,undefined,p.cls);giveItem(x);toast('Takas: <span style="color:'+RAR[x.rar].c+'">'+x.name+'</span>',true)}sfx('gold');refreshUI();saveGame();break}case 'maptab':G.mapTab=v;renderMap();break;
  case 'invtab':G.invTab=v;refreshUI();break;case 'shoptab':G.shopTab=v;refreshUI();break;case 'smithtab':G.smithTab=v;refreshUI();break;
  case 'enhopt':if(v==='prot')G.enhProt=!G.enhProt;else G.enhDust=!G.enhDust;break;
  case 'sellmat':{const n=p.mats[v]||0;if(n){p.gold+=matPrice(v)*n;p.mats[v]=0;sfx('gold');refreshUI();saveGame()}break}
  case 'buymat':{const pr=+v2;if(p.gold>=pr){p.gold-=pr;addMat(v,1);sfx('gold',.5);refreshUI();saveGame()}break}
  case 'repair':{const it=findItem(v);if(it){const c=repairCost(it);if(p.gold>=c){p.gold-=c;it.dur=it.mdur;sfx('mace',.5);recalc(p);refreshUI();saveGame()}}break}
  case 'repairall':{let t=0;for(const s of SLOTS){const it=p.eq[s];if(it&&it.dur<it.mdur)t+=repairCost(it)}if(p.gold>=t){p.gold-=t;for(const s of SLOTS){const it=p.eq[s];if(it)it.dur=it.mdur}sfx('mace');toast('Tüm eşyalar tamir edildi');recalc(p);refreshUI();saveGame()}break}
  case 'trtab':G.trTab=v;renderNpc();break;case 'trsel':G.trSel=v;renderNpc();break;case 'trf':G.trF=v;renderNpc();break;case 'trps':G.trPs=v;renderNpc();break;
  case 'learn':learnSkill(v);break;case 'learnps':learnPs(v);break;case 'psl':togglePs(v);break;case 'ldo':toggleLoad(v);break;case 'unload':toggleLoad(v);break;
  case 'cq':classQuest(v,v2);break;case 'quest':togglePanel('pQuest');break;case 'world':togglePanel('pWorld');break;case 'bes':togglePanel('pBes');break;case 'menu':togglePanel('pMenu');break;
  case 'close':$(v).classList.remove('open');hideTip();if(v==='pNpc')G.openNpc=null;break;
  case 'pot':usePotMap(v);break;
  case 'recall':if(G.scene!=='play')break;if(G.recall){G.recall=null;toast('Işınlanma iptal edildi')}else if(inSafe(p))toast('Zaten kamptasın');else{G.recall={t:3};toast('Kampa dönülüyor... hareket etme.')}break;
  case 'sel':G.selItem={where:'bag',id:v};blip(500);refreshUI();break;
  case 'selq':if(p.eq[v]){G.selItem={where:'eq',slot:v};refreshUI()}break;
  case 'equip':{const it=p.bag.find(x=>x.id===v);if(it)equip(it);break}
  case 'unequip':unequip(v);break;
  case 'sellbag':{const it=p.bag.find(x=>x.id===v);if(it)sellItem(it);break}
  case 'sellall':sellAll(+v);break;
  case 'sortbag':p.bag.sort((a,b)=>b.rar-a.rar||SLOTS.indexOf(a.slot)-SLOTS.indexOf(b.slot)||b.ilvl-a.ilvl);refreshUI();break;
  case 'stat':addStat(v,1);break;case 'stat5':addStat(v,5);break;
  case 'team':{if(!v){togglePanel('pTeam');break}const i=p.team.indexOf(v);if(i<0&&ALLY[v].gacha&&p.lvl<GLVL){toast('Çağrılmış yoldaşlar Sv '+GLVL+'\'ten itibaren savaşa katılabilir');break}if(i>=0)p.team.splice(i,1);else if(p.team.length>=allySlots(p))toast('Tüm yoldaş yuvaları dolu');else p.team.push(v);blip(600);refreshUI();saveGame();break}
  case 'buy':buyItem(+v);break;case 'buyp':buyPot(v,+v2);break;
  case 'sell':{const it=p.bag.find(x=>x.id===v);if(it)sellItem(it);break}
  case 'reroll':{const pp=(12+G.Z.lv[0]*5)*4;if(p.gold>=pp){p.gold-=pp;genShop();refreshUI()}break}
  case 'enh':enhance(v);break;
  case 'acc':acceptQ(v);break;case 'turn':turnQ(v);break;case 'warp':warp(+v);break;
  case 'save':saveGame();toast('Oyun kaydedildi');break;
  case 'title':saveGame();toTitle();break;
  case 'respawn':respawn();break;
  case 'vicok':closeBattle();break;
  case 'spd':G.speed=G.speed===1?2:G.speed===2?3:1;$('spdBtn').textContent='Hız ×'+G.speed;break;
  case 'auto':G.auto=!G.auto;$('autoBtn').textContent='Oto: '+(G.auto?'Açık':'Kapalı');$('autoBtn').classList.toggle('on',G.auto);if(G.auto&&G.bt&&G.bt.pending)done(autoChoose(G.bt.pending.u));break;
 }
}
$('ui').addEventListener('click',e=>{unlockAudio();const el=e.target.closest('[data-act]');if(el&&!el.disabled){act(el.dataset.act);return}const b=e.target.closest('[data-bact]');if(b&&!b.disabled)onBtAct(b.dataset.bact)});
/* ================= Girdi ================= */
function updMouse(e){const r=cv.getBoundingClientRect(),m=G.mouse;m.x=(e.clientX-r.left)/r.width*VW;m.y=(e.clientY-r.top)/r.height*VH}
function hover(){
 const m=G.mouse;
 if(G.scene==='battle'&&G.bt){const u=unitAt(m.x,m.y);G.bt.hover=u;cv.style.cursor=G.bt.targeting?(validTarget(u)?'pointer':'not-allowed'):'default';return}
 m.wx=m.x/ZOOM+G.cam.x;m.wy=m.y/ZOOM+G.cam.y;let best=null,bd=1e9;
 for(const e of G.enemies){const h=monH(e.d,e.boss?1.3:.95),d=Math.hypot(e.x-m.wx,e.y-h*.45-m.wy);if(d<Math.max(24,h*.55)&&d<bd){bd=d;best={t:'e',o:e}}}
 if(!best)for(const ch of G.chests){if(G.p.opened.includes(ch.id)||!chSeen(ch))continue;if(Math.hypot(ch.x-m.wx,ch.y-12-m.wy)<30){best={t:'c',o:ch};break}}
 if(!best)for(const n of G.npcs)if(Math.hypot(n.x-m.wx,n.y-28-m.wy)<32){best={t:'n',o:n};break}
 if(!best)for(const q of G.portals)if(Math.hypot(q.x-m.wx,q.y-50-m.wy)<55){best={t:'q',o:q};break}
 if(!best)for(const ev of G.events)if(Math.hypot(ev.x-m.wx,ev.y-30-m.wy)<38){best={t:'v',o:ev};break}
 if(!best)for(const s of (G.fspots||[]))if(s.cd<=0&&Math.hypot(s.px-m.wx,s.py-m.wy)<40){best={t:'f',o:s};break}
 if(!best)for(const n of (G.nodes||[]))if(Math.hypot(n.x-m.wx,n.y-20-m.wy)<34){best={t:'g',o:n};break}
 if(!best)for(const z of (G.W.puz||[]))if(Math.hypot(z.x-m.wx,z.y-40-m.wy)<44){best={t:'z',o:z};break}
 if(!best&&G.W.way&&Math.hypot(G.W.way.x-m.wx,G.W.way.y-30-m.wy)<40)best={t:'w',o:G.W.way};
 m.over=best;cv.style.cursor=best?(best.t==='e'?'crosshair':'pointer'):'default';
}
function onDown(){
 const p=G.p;if(G.scene!=='play'||!p||G.trans||$('pMenu').classList.contains('open'))return;
 hover();const o=G.mouse.over,m=G.mouse;
 if($('pNpc').classList.contains('open'))closeAll(true);
 if(o&&o.t==='e'){p.target=o.o;p.dest=null;p.pend=null;ring(o.o.x,o.o.y,34,'#ff5a4a',.3)}
 else if(o&&o.t==='c'){p.pend={kind:'chest',ref:o.o};p.target=null;p.dest=null}
 else if(o&&o.t==='n'){p.pend={kind:'npc',ref:o.o};p.target=null;p.dest=null}
 else if(o&&o.t==='q'){p.pend={kind:'portal',ref:o.o};p.target=null;p.dest=null}
 else if(o&&o.t==='w'){p.pend={kind:'way',ref:o.o};p.target=null;p.dest=null}
 else if(o&&o.t==='v'){p.pend={kind:'evt',ref:o.o};p.target=null;p.dest=null}
 else if(o&&o.t==='z'){p.pend={kind:'puz',ref:o.o};p.target=null;p.dest=null}
 else if(o&&o.t==='f'){p.pend={kind:'fish',ref:o.o};p.target=null;p.dest=null}
 else if(o&&o.t==='g'){p.pend={kind:'node',ref:o.o};p.target=null;p.dest=null}
 else{p.target=null;p.pend=null;p.dest={x:m.wx,y:m.wy};m.hold=true;if(G.recall){G.recall=null;toast('Işınlanma iptal edildi')}}
}
cv.addEventListener('pointerdown',e=>{
 unlockAudio();updMouse(e);
 if(G.scene==='battle'){if(e.button===2){if(G.bt&&G.bt.targeting){clearTarget();if(G.bt.pending)showMenu('main')}else if(G.bt&&G.bt.pending&&!$('btCmd').hidden)showMenu('main');return}hover();if(G.bt&&G.bt.targeting)pickTarget(G.bt.hover);return}
 if(e.button===2)return;G.mouse.down=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}onDown();
});
cv.addEventListener('pointermove',e=>{updMouse(e);if(G.scene==='battle')hover()});
window.addEventListener('pointerup',()=>{G.mouse.down=false;G.mouse.hold=false});
document.addEventListener('contextmenu',e=>{if(e.target.closest('#stage'))e.preventDefault()});
const p0=()=>G.p;
window.addEventListener('keydown',e=>{
 if(e.target&&e.target.tagName==='INPUT')return;if(G.scene!=='play'||!G.p)return;const k=e.key.toLowerCase();
 if(k==='escape'){if(anyPanel())closeAll(true);else openPanel('pMenu');return}
 const map={z:()=>usePotMap('hp'),x:()=>usePotMap('mp'),v:()=>usePotMap('cure'),k:()=>togglePanel('pSkills'),j:()=>togglePanel('pAch'),i:()=>togglePanel('pInv'),c:()=>togglePanel('pInv'),l:()=>togglePanel('pQuest'),m:()=>togglePanel('pMap'),b:()=>togglePanel('pBes'),t:()=>togglePanel('pTeam'),h:()=>act('recall'),' ':()=>{if(G.fish){e.preventDefault();if(document.activeElement)document.activeElement.blur();fishPull()}},r:()=>{if(p0().mount)rideToggle()}};
 if(map[k])map[k]();
});
/* ================= Döngü ================= */
let last=0;
function frame(ts){
 const dt=Math.min(.05,(ts-(last||ts))/1000);last=ts;G.t+=dt;
 if(G.transFx)G.transFx.t+=dt;
 if(G.trans){G.trans.t+=dt;if(G.trans.t>=.45&&!G.trans.done){G.trans.done=true;finishTrans()}}
 if(G.p&&G.W){
  if(G.scene==='play'){if(!$('pMenu').classList.contains('open')){if(!G.trans)updMap(dt);hover()}const Zv=VW/ZOOM,Zh=VH/ZOOM;G.cam.x=lerp(G.cam.x,cl(G.p.x-Zv/2,0,WZ.w-Zv),Math.min(1,dt*8));G.cam.y=lerp(G.cam.y,cl(G.p.y-Zh/2-20,0,WZ.h-Zh),Math.min(1,dt*8));updHUD();G.saveT+=dt;if(G.saveT>20){G.saveT=0;saveGame()}}
  else if(G.scene==='battle'){updBattle(dt);updBattleUI()}
  updParts(dt);
  if($('pInv').classList.contains('open')&&Math.floor(G.t*10)%3===0)drawPreview();
 }

 draw();
 requestAnimationFrame(frame);
}
/* ================= Açılış ================= */
window.addEventListener('resize',fit);
(async function boot(){
 fit();$('loadTxt').textContent='Dünya yükleniyor...';
 await loadCore(k=>{$('loadBar').style.width=Math.round(k*100)+'%'});
 try{await Promise.all(['900 20px Cinzel','400 16px "Alegreya Sans"','700 16px "Alegreya Sans"','900 16px "Alegreya Sans"'].map(f=>document.fonts.load(f)))}catch(e){}
 $('loading').hidden=true;buildCreator();toTitle();
 requestAnimationFrame(frame);
})();
window.__eld={CLS,G,startGame,act,startBattle,EN,ZONES,QS,SK,ALLY,newFoe,autoChoose,enterZone,addXp,genItem,recalc,allyStats,giveItem,turnQ,acceptQ,calcHit,foeStats,need,REF,equip,refreshPlayerSprite,CC};
/* ---- otomatik kayıt: pencere kapanırken, arka plana geçerken ve düzenli aralıkla ---- */
addEventListener('beforeunload',()=>{try{saveGame()}catch(e){}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)try{saveGame()}catch(e){}});
setInterval(()=>{try{if(G.scene==='play')saveGame()}catch(e){}},30000);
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
{const _a2=act;act=function(a){if(a==='helmtog2'){G.p.showHelm=G.p.showHelm===false?true:false;refreshPlayerSprite();renderInv();return}return _a2.apply(this,arguments)}}
/* ---------------- 7) SES TASARIMI (Kenney CC0, OpenGameArt CC0/CC-BY/CC-BY-SA) ---------------- */
// eylem sesleri
{const _a3=act;act=function(a){const k=String(a).split(':')[0];
 if(k==='equip')sfx('k:equip1|equip2|equip3',.6);else if(k==='unequip')sfx('k:unequip',.6);
 else if(/^gem(in|put|all|merge)/.test(k))sfx('k:gem|gem2',.6);
 return _a3.apply(this,arguments)}}
/* ---------------- 3) GÖRÜNÜMLER EŞYALARLA GELİR (gardırop parayla değil, bulunarak açılır) ---------------- */
{const _a=act;act=function(a){const [k,v]=String(a).split(':');if(k==='buywing'){const p=G.p,pr=WINGP(v);if(p.gold<pr){toast('Yeterli altının yok.');return}if(!confirmTwice('buywing'+v,'Satın almak için tekrar tıkla ('+fmtN(pr)+' altın)'))return;
  p.gold-=pr;p.wunl=p.wunl||{};p.wunl[v]=1;p.tmog=p.tmog||{};p.tmog.back={k:v,c:null,n:trName(v)};sfx('k2:gold',.7);notify('epic',trName(v),'Gardıroba eklendi ve giyildi');refreshPlayerSprite();updHUD();refreshUI();return}
 if(k==='helmtog3'){const p=G.p;p.showHelm=p.showHelm===false?true:false;refreshPlayerSprite();renderInv();return}
 return _a.apply(this,arguments)}}
/* ---------------- 5) ÖDÜL PANOSU & ŞEREF NİŞANI TAKASI (yeni arayüz) ---------------- */
{const _a=act;act=function(a){const [k,v]=String(a).split(':');if(k==='btab'){G.bTab=v;refreshUI();return}
 if(k==='btok'&&v==='look'){const p=G.p;if((p.mats['Şeref Nişanı']||0)<15)return;const before=Object.keys(p.wunl||{}).length;dropLook(1,'Nişan takası');if(Object.keys(p.wunl||{}).length>before){p.mats['Şeref Nişanı']-=15}else toast('Açılacak görünüm kalmadı.');refreshUI();saveGame();return}
 return _a.apply(this,arguments)}}
/* ---------------- 7) MARANGOZLUK: odunun kendi atölyesi ---------------- */
{const _a=act;act=function(a){const [k,v]=String(a).split(':');if(k==='woodc'){const p=G.p,R=WOODR.find(x=>x.id===v),P=profGet('wood');if(!R||P.lv<R.lv||p.gold<R.g)return;for(const m in R.m)if((p.mats[m]||0)<R.m[m])return;
  for(const m in R.m)p.mats[m]-=R.m[m];p.gold-=R.g;R.fx(p);profXp('wood',4+R.t*3,'Oduncu');sfx('k:chop2',.6);setTimeout(()=>sfx('k:forge1',.5),180);toast('🪵 '+R.n+' hazır!',true);recalc(p);refreshUI();saveGame();return}
 return _a.apply(this,arguments)}}
/* ---------------- 12) MİNİ OYUNLAR: kilit açma, örs, kazan ---------------- */
{const _a=act;act=function(a){const [k,v]=String(a).split(':');
 if(k==='mgskip'){if(MG){const d=MG.done;MG.over=true;$('pMini').classList.remove('open');MG=null;d&&d({ok:false,skip:true})}return}
 if(k==='close'&&v==='pMini'){$('pMini').classList.remove('open');return}
 return _a.apply(this,arguments)}}
{const _a=act;act=function(a){const s=String(a),[k,v,v2]=s.split(':');const p=G.p;
 if(k==='rcraft'&&!G._mgRun){const R=RCPS[s.slice(7)];if(R&&rcpKnown(p,s.slice(7))&&rcpCraftable(p,R)){craftQ(()=>{G._mgRun=1;try{_a.call(this,a)}finally{G._mgRun=0}});return}}
 if(k==='forge'&&!G._mgRun){const t=+v,ore=NODEK.ore.mats[t-1],wd=NODEK.wood.mats[t-1];if((p.mats[ore]||0)>=4&&(p.mats[wd]||0)>=2&&p.gold>=forgeCost(t)){craftQ(()=>{G._mgRun=1;try{_a.call(this,a)}finally{G._mgRun=0}});return}}
 if(k==='craft'&&!G._mgRun){const r=RCP.find(x=>x[0]===v);if(r&&r[2]==='alch'){const P=profGet('alch');if(P.lv>=r[3]&&p.gold>=r[5]&&Object.keys(r[4]).every(m=>(p.mats[m]||0)>=r[4][m])){
   if(MGSKIP){return _a.apply(this,arguments)}mgOpen('brew',{skip:'Hızlı demle'},res=>{G._mgRun=1;try{_a.call(this,a)}finally{G._mgRun=0}if(res&&res.ok&&res.q>=.8){r[6](p);notify('buff','Kusursuz Demleme','Kazan iki kat verdi: '+r[7]);refreshUI()}});return}}}
 return _a.apply(this,arguments)}}
/* ---------------- 14) KAMPA DÖNÜŞ: büyü halkası, ışık sütunu, yumuşak ses ---------------- */
{let rcS=false;const _a=act;act=function(a){const r=_a.apply(this,arguments);if(a==='recall'){if(G.recall&&!rcS){rcS=true;sfx('c/single/teleport_1',.45)}else if(!G.recall)rcS=false}return r}
 setInterval(()=>{if(!G.recall)rcS=false},200)}
/* ---------------- 19) DEMİRCİ: örs başında güçlendirme sahnesi ---------------- */
{const _a=act;act=function(a){const [k,v]=String(a).split(':');const p=G.p;
 if(k==='enhsel'){G.enhSel=v;refreshUI();return}
 if(k==='enhopt'){const r=_a.apply(this,arguments);refreshUI();return r}
 if(k==='enh2'){if(ENHA)return;const it=findItem(v);if(!it)return;const c=enhCost(it),ns=enhStones(it);if(p.gold<c||(p.mats['Güçlendirme Taşı']||0)<ns)return;
  const box=$('enhcv')&&$('enhcv').closest('.anvil');ENHA={t0:performance.now()/1000,ph:'hit',sp:[]};const btn=document.querySelector('.enhgo');if(btn)btn.disabled=true;
  [0,320,640].forEach((ms,i)=>setTimeout(()=>{sfx(i===2?'k:anvil':'k:forge1|forge2',.6);enhSparks(i===2?26:14,['#ffe9a0','#ffc84a','#ffffff','#ff9a3a']);if(box){box.classList.remove('thump');void box.offsetWidth;box.classList.add('thump')}},ms+250));
  setTimeout(()=>{const before=it.enh||0;G._muteSfx=1;try{enhance(v)}finally{G._muteSfx=0}const after=it.enh||0;const res=after>before?'ok':after<before?'down':'fail';
   ENHA.ph='res';ENHA.res=res;ENHA.t0=performance.now()/1000;
   if(res==='ok'){sfx('n/lvlup/glassbell',.6);enhSparks(30,['#fff4c0','#ffd04a','#ffffff']);if(after>=10)sfx('n/lvlup/orchestra',.5)}
   else if(res==='down'){sfx('k:explode',.45);setTimeout(()=>sfx('n/fsl/Trap_01',.5),120)}else{sfx('k:fail',.6);sfx('n/fsl/Trap_00',.4)}
   const stage=document.querySelector('.enhs');if(stage){stage.classList.remove('rok','rdown','rfail');void stage.offsetWidth;stage.classList.add('r'+res)}
   setTimeout(()=>{ENHA=null;refreshUI()},1100)},1250);return}
 return _a.apply(this,arguments)}}
/* ---------------- 20) MÜCEVHER ATÖLYESİ: yeni tasarım, ses ve parıltı ---------------- */
{const _a=act;act=function(a){const [k,v,v2]=String(a).split(':');const before=k.startsWith('gem')||k==='sockadd'?JSON.stringify(SLOTS.map(s=>G.p.eq[s]&&G.p.eq[s].gems)):null;
 if(before){G._muteSfx=1;let r;try{r=_a.apply(this,arguments)}finally{G._muteSfx=0}
  const fx=(sel,cls)=>setTimeout(()=>{document.querySelectorAll(sel).forEach(e=>{e.classList.remove(cls);void e.offsetWidth;e.classList.add(cls)})},40);
  if(k==='gemput'){sfx('k:gem',.7);sfx('n/fsl/Spell_00',.3);const s=G._lastSel;fx('.gsock.full','pop')}
  else if(k==='gemsel'){sfx('k:ui_click2',.4);G._lastSel=v+':'+v2}
  else if(k==='gemout'){sfx('k:gem2',.5)}
  else if(k==='gemmerge'||k==='gemmergeall'){sfx('k:gem',.6);setTimeout(()=>sfx('n/lvlup/glassbell',.55),180);fx('.gcard','flash')}
  else if(k==='gemall'){sfx('k:gem',.6);setTimeout(()=>sfx('k:gem2',.5),120);fx('.gsock.full','pop')}
  else if(k==='gemoutall'){sfx('k:gem2',.5)}
  else if(k==='sockadd'){sfx('k:anvil',.55);setTimeout(()=>sfx('k:gem2',.5),160);fx('.gsock:not(.lockd)','pop')}
  return r}
 return _a.apply(this,arguments)}}
/* ---------------- 22) HUD: saat minimapin üstünde, minimap yakınlaştırma, açıklamalı düğmeler, yeni görev paneli ---------------- */
{const _a=act;act=function(a){const [k,v]=String(a).split(':');if(k==='mmz'){G.mmSpan=Math.max(58,Math.min(112,(G.mmSpan||80)*(+v>0?1.15:.87)));return}return _a.apply(this,arguments)}}
/* ---------------- 26) SAVAŞA GİRİŞ: kamera itişi + kılıç çizgisi + piksel çözülme ---------------- */
{const _a=act;act=function(a){if(a==='mgskiptog'){MGSKIP=!MGSKIP;try{localStorage.setItem('eld_mgskip',MGSKIP?'1':'0')}catch(e){}refreshUI();return}return _a.apply(this,arguments)}}
/* ---------------- 29) AŞÇILIK: balık ve yaratık etinden yemekler ---------------- */
{const _a=act;act=function(a){const [k,v]=String(a).split(':');if(k==='cook'){const p=G.p,R=COOKR[+v];if(!R||!cookOk(p,R))return;
  if(MGSKIP){doCook(R,0);return}mgOpen('brew',{skip:'Hızlı pişir',title:'Ocak Başı',desc:'Ateşi basılı tutarak harla, bırakarak kıs. İbreyi yeşil bölgede tutarsan yemek kusursuz olur.'},res=>{doCook(R,res&&res.ok?res.q:0)});return}
 return _a.apply(this,arguments)}}
/* ---------------- 30) YARATIK REHBERİ: bölge bölge ---------------- */
{const _a=act;act=function(a){const [k,v]=String(a).split(':');if(k==='besz'){G.besZ=+v;renderBes();return}if(a==='bes'){G.besZ=null}return _a.apply(this,arguments)}}
/* ---------------- 32) BAŞARIMLAR: kategoriler ve madalyalar ---------------- */
{const _a=act;act=function(a){const [k,v]=String(a).split(':');if(k==='achcat'){G.achCat=v;renderAch();return}return _a.apply(this,arguments)}}
/* ---------- 4) AĞAÇ EKRANI ---------- */
{const _a=act;act=function(a){const [k,v]=String(a).split(':');
 if(k==='t9b'){G.t9b=v;G.t9n=null;blip(560);renderSkills();const t=document.querySelector('.t9tree');if(t)t.scrollTop=0;return}
 if(k==='t9n'){G.t9n=a.slice(4);blip(640);const tr=document.querySelector('.t9tree'),y=tr?tr.scrollTop:0;renderSkills();const t2=document.querySelector('.t9tree');if(t2)t2.scrollTop=y;return}
 if(k==='ldo'&&G.skTab==='tal'){const tr=document.querySelector('.t9tree'),y=tr?tr.scrollTop:0;const r=_a.apply(this,arguments);const t2=document.querySelector('.t9tree');if(t2)t2.scrollTop=y;return r}
 if(k==='tal'){const tr=document.querySelector('.t9tree'),y=tr?tr.scrollTop:0;const r=_a.apply(this,arguments);const t2=document.querySelector('.t9tree');if(t2)t2.scrollTop=y;return r}
 return _a.apply(this,arguments)}}
/* ---------- 6) GÖREV YENİLEMESİ ---------- */
// kabul edilince, bölgede zaten yapılmış keşif/bulmaca sayılır
{const _ac=acceptQ;acceptQ=function(id){const q=QS[id],p=G.p;const r=_ac.apply(this,arguments);if(q&&q.kind==='ev'&&p.q[id]){
 if(q.ev==='vista')p.q[id].n=Math.min(q.n,Object.keys(p.vistas||{}).filter(v=>v.startsWith('vs'+q.z+'_')).length);
 if(q.ev==='puz')p.q[id].n=Math.min(q.n,Object.keys(p.puz||{}).filter(v=>v.startsWith('pz'+q.z+'_')).length)}return r}}
/* ---------- 7) ARANAN CANAVARLAR (panoda kalıcı nadir av sözleşmeleri) ---------- */
{const _a=act;act=function(a){const [k,v]=String(a).split(':');if(k==='wanted'){const p=G.p;p.wanted=p.wanted||{};if(p.wanted[v]||!((p.rareK||{})[v]))return;p.wanted[v]=1;const R=wantedRew(v);p.gold+=R.g;addMat('Şeref Nişanı',R.tok);addXp(R.xp);
 const it=genItem(G.Z.lv[1]+2,rollW([0,0,0,70,27,3]),undefined,p.cls);giveItem(it);banner('☠ Av Tamamlandı',EN[v].n.split(',')[0]);sfx('k2:win',.5);toast('Ödül: '+fmtN(R.g)+' altın, '+R.tok+' Şeref Nişanı, <span style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</span>',true);refreshUI();saveGame();return}return _a.apply(this,arguments)}}
/* ---------- 2) ÇANTA KAPASİTESİ ---------- */
{const _a=act;act=function(a){if(a==='bagup'){const p=G.p,pr=bagUpPrice(p);if(bagMax(p)>=BAGMAXC||p.gold<pr)return;p.gold-=pr;p.bagMax=bagMax(p)+5;sfx('k2:lvl',.4);toast('🎒 Çanta büyüdü: '+p.bagMax+' yuva');refreshUI();saveGame();return}return _a.apply(this,arguments)}}
/* ---------- 4) YEMEKLER: pişir, taşı, istediğin an ye ---------- */
{const _a=act;act=function(a){const s=String(a);if(s.startsWith('eat:')){eatFood(s.slice(4));return}return _a.apply(this,arguments)}}
/* ---------- 7) BİNEK İN/BİN DÜĞMESİ ---------- */
{const _a=act;act=function(a){if(a==='ride'){rideToggle();return}return _a.apply(this,arguments)}}
/* ---------- 2) GÖREV PANELİ: küçült / büyüt ---------- */
{const _a=act;act=function(a){if(a==='trtog'){const p=G.p;p.trMin=!p.trMin;renderTracker();saveGame();return}return _a.apply(this,arguments)}}
/* ---------- 5) HAN ve KERVANBAŞI PANELLERİ ---------- */
{const _a=act;act=function(a){const [k,v]=String(a).split(':');
 if(k==='rest'){const p=G.p,c=restCost();if(p.gold<c)return;p.gold-=c;p.hp=p.maxHp;p.mp=p.maxMp;mapBuff('xp',.15,600,'Dinlenmiş');sfx('k2:lvl',.4);toast('🛏 Güzel bir uyku çektin. Can ve kaynak doldu.');refreshUI();saveGame();return}
 if(k==='carstart'){caravanStart(+v);return}
 return _a.apply(this,arguments)}}
/* ---------- 8) KÜÇÜK DÜZELTMELER ---------- */
{const _a=act;act=function(a){const s=String(a);if(s.startsWith('qgo:')){const q=QS[s.slice(4)],p=G.p;const n=q&&G.npcs.find(x=>x.id===q.npc);if(!n){act('quest');return}p.pend={kind:'npc',ref:n};p.target=null;p.dest=null;toast('→ '+n.n);return}return _a.apply(this,arguments)}}
/* ---------- 5) KAMPA DÖN KALDIRILDI ---------- */
{const _a=act;act=function(a){if(a==='recall'){toast('Şehre dönmek için yürü ya da şehirlerdeki Işınlanma Kapısı\'nı kullan.');return}return _a.apply(this,arguments)}}
/* ---------- 4) ONAY PENCERESİ (yanlışlıkla satın almayı önler) ---------- */
{const CF={buy:v=>{const it=G.shop&&G.shop[+v];return it&&('<b style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</b> · '+fmtN(it.price)+' altın')},
  btok:v=>{const it=BOUNTYSHOP.find(x=>x[0]===v);return it&&('<b>'+it[1]+'</b> · '+it[2]+' Şeref Nişanı')},
  mountbuy:v=>{const m=MOUNTS.find(x=>x[0]===v);return m&&('<b>'+m[1]+'</b> · '+fmtN(m[3])+' altın')},
  buywing:v=>'<b>'+esc(trName(v))+'</b> · '+fmtN(WINGP(v))+' altın',bagup:()=>'<b>Çanta Genişletme</b> · '+fmtN(bagUpPrice(G.p))+' altın',
  buy14:v=>{const it=SHOP14.find(x=>x[0]===v);return it&&('<b>'+it[1]+'</b> · '+fmtN(sh14Price(it))+' altın')},lkbuy:v=>{const it=LKM.find(x=>x[0]===v);return it&&('<b>'+it[1]+'</b> · '+fmtN(lkPrice(it))+' altın')}};
 const _a=act;act=function(a){const s=String(a),i=s.indexOf(':'),k=i<0?s:s.slice(0,i),v=i<0?'':s.slice(i+1);
  if(CF[k]&&!G._cfOK){const m=CF[k](v.split(':')[0]);if(m){askConfirm(m,()=>{G._cfOK=1;try{act(a)}finally{G._cfOK=0}});return}}
  return _a.apply(this,arguments)}}
/* ---------- 5) İKİ TÜCCAR: erzak/binek (sabit mal) + silah/zırh (dönen mal) ---------- */
{const _a=act;act=function(a){const s=String(a);if(s.startsWith('buy14:')){const p=G.p,k=s.slice(6),it=SHOP14.find(x=>x[0]===k);if(!it)return;const pr=sh14Price(it);if(p.gold<pr){toast('Yeterli altının yok');return}p.gold-=pr;
  if(SHMAT[k])addMat(SHMAT[k],1);else{const P=SHPOT[k];mapBuff(P[0],P[1],600,P[2])}sfx('gold',.5);refreshUI();saveGame();return}
 if(s==='mselq:junk'){const p=G.p,M=G.matSel=G.matSel||new Set();const forge=JSON.stringify([NODEK.ore.mats,NODEK.wood.mats]),qs=JSON.stringify(Object.keys(p.q||{}).map(id=>QS[id]));
  Object.keys(p.mats).forEach(m=>{if(!(p.mats[m]>0)||/Güçlendirme|Tılsım|Şans|Yıldız Kristali|Şeref Nişanı|Maymuncuk/.test(m)||(typeof gemParse==='function'&&gemParse(m)))return;if(fishPrice(m)>0||forge.includes('"'+m+'"')||qs.includes(m))return;if(matUses(m).length)return;M.add(m)});blip(500);refreshUI();return}
 return _a.apply(this,arguments)}}
/* ---------- 6) ÖDÜL PANOSU: daha çok sözleşme ve takas ---------- */
{const _a=act;act=function(a){const s=String(a);if(s.startsWith('btok:')){const v=s.slice(5),p=G.p,it=BOUNTYSHOP.find(x=>x[0]===v);if(it&&['gem','pick3','xpscroll','set','talent'].includes(v)){const tok=p.mats['Şeref Nişanı']||0;if(tok<it[2]){toast('Yeterli nişanın yok');return}
  if(v==='talent'&&(p.talBuy||0)>=5){toast('Kadim Bilgi en fazla 5 kez alınabilir');return}p.mats['Şeref Nişanı']-=it[2];
  if(v==='gem')toast('Takas: '+dropGem(G.Z.lv[1]),true);else if(v==='pick3')addMat('Usta Maymuncuk',3);else if(v==='xpscroll')mapBuff('xp',.25,1800,'Bilgelik Parşömeni');
  else if(v==='set'){const x=genItem(G.Z.lv[1]+1,3,undefined,p.cls);giveItem(x);toast('Takas: <span style="color:'+RAR[x.rar].c+'">'+esc(x.name)+'</span>',true)}else{p.talBuy=(p.talBuy||0)+1;p.talB=(p.talB||0)+1;toast('Kadim Bilgi: +1 yetenek puanı',true)}
  sfx('gold');refreshUI();saveGame();return}}return _a.apply(this,arguments)}}
/* ---------- 9) KİLİT USTASI, ZORLA AÇMA, USTA MAYMUNCUK ---------- */
{const _a=act;act=function(a){const s=String(a);if(s.startsWith('lkbuy:')){const p=G.p,k=s.slice(6),it=LKM.find(x=>x[0]===k);if(!it)return;const pr=lkPrice(it),P=profGet('lock');if(p.gold<pr)return;
  if(k==='lesson'){if(P.lv>=25)return;P.lv++;P.xp=0;toast('Kilit Açma seviye '+P.lv,true)}else if(k==='pick')addMat('Usta Maymuncuk',3);else{if(p.lockForce)return;p.lockForce=1;toast('Zorla Açma tekniğini öğrendin',true)}
  p.gold-=pr;sfx('gold',.5);refreshUI();saveGame();return}
 if(s==='chforce'){if(typeof MG==='undefined'||!MG||MG.mode!=='lock'||MG.over)return;const c=G._chC,t=c?chTier(c):1,L=profGet('lock').lv,ch=Math.max(.06,Math.min(.8,.3+L*.018-t*.09));
  if(Math.random()<ch){sfx('k:door',.6);mgEnd({ok:true,q:0,forced:1})}else{sfx('k:fail',.5);mgEnd({ok:false})}return}
 return _a.apply(this,arguments)}}
/* ---------- 12) YETENEK AĞACI: daha çok düğüm, piksel simgeler, dal bazlı sıfırlama ---------- */
{const _a=act;act=function(a){const s=String(a);if(s.startsWith('talrb:')){const p=G.p,bk=s.slice(6),c=brResetCost(p,bk);if(!c)return;if(p.gold<c){toast('Yeterli altının yok');return}
  askConfirm('<b>'+((T9[p.cls].find(b=>b.k===bk)||{}).n||'')+'</b> dalı sıfırlanacak · '+fmtN(c)+' altın',()=>{p.gold-=c;for(const id in p.tal){if(t9Free(p,id))continue;const N=CTALN[id];if(!N||N.b!==bk||N.cls!==p.cls)continue;if(N.act){delete p.sk[N.act];p.load=p.load.filter(x=>x!==N.act)}if(N.ps){delete p.ps[N.ps];p.psl=(p.psl||[]).filter(x=>x!==N.ps)}delete p.tal[id]}
   if(!p.load.length){const f=Object.keys(p.sk)[0];if(f)p.load.push(f)}toast('Dal sıfırlandı, puanlar geri verildi');recalc(p);refreshUI();saveGame()});return}return _a.apply(this,arguments)}}
