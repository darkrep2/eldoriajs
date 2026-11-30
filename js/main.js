'use strict';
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
function learnSkill(id){const p=G.p,s=SKX[id];if(!s)return;const r=p.sk[id]||0;if(r>=SKRANK)return;if(p.lvl<s.lv+r*4){toast('Seviye '+(s.lv+r*4)+' gerekli');return}const pr=skPrice(s,r);if(p.gold<pr){toast('Yeterli altının yok');return}
 p.gold-=pr;p.sk[id]=r+1;if(!r&&p.load.length<loadSlots(p))p.load.push(id);sfx('magic-holy-1',.6);toast(r?s.n+' kademe '+(r+1)+'!':'Yeni yetenek: '+s.n);refreshUI();saveGame()}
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
 else if(k==='mp'){if(p.cls==='warrior'){toast('Savaşçı Öfkesi yalnızca savaşta kazanılır');return}if(p.mp>=p.maxMp){toast('Kaynağın zaten dolu');return}p.pot.mp--;p.mp=Math.min(p.maxMp,p.mp+Math.round(p.maxMp*.5))}else{p.pot[k]--;toast('Arındın')}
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
/* ================= Başlık ekranı / karakter yaratma ================= */
const CC={cls:'warrior',sex:'m',skin:'light',hair:'messy1',hc:'darkbrown',eyes:'blue',slot:0};
function ccLook(){const p={cls:CC.cls,look:ccLookObj(),eq:{}};p.eq.weapon=genItem(1,0,'weapon',CC.cls,{wt:CC.cls==='warrior'?'sword':undefined});p.eq.chest=genItem(1,0,'chest',CC.cls);return heroLook(p)}
let CCPREV=null;
async function ccRefresh(){
 const L=ccLook();await preloadLook(L);CCPREV=charSprite(L);
 $$('[data-act^="cc"]').forEach(b=>{const [k,v]=b.dataset.act.split(':');const f=k.slice(2);b.classList.toggle('sel',CC[f]===v)});
 $('ccDesc').textContent=CLS[CC.cls].desc;
}
function renderSlots(){
 let h='';for(let s=0;s<3;s++){const o=loadSave(s);h+='<div class="slotc'+(CC.slot===s?' sel':'')+'" data-act="ccslot:'+s+'"><b>Kayıt '+(s+1)+'</b>'+(o?'<span>'+o.name+' · '+CLS[o.cls].name+' Sv '+o.lvl+'</span><small>'+ZONES[o.zone].name+'</small><div><button class="btn sm" data-act="load:'+s+'">Devam Et</button><button class="btn sm ghost" data-act="del:'+s+'">Sil</button></div>':'<span class="mt">Boş</span>')+'</div>'}
 $('slots').innerHTML=h;
}
const TITLE_ACTS={
 cccls:v=>{CC.cls=v;ccRefresh()},ccsex:v=>{CC.sex=v;ccRefresh()},ccskin:v=>{CC.skin=v;ccRefresh()},cchair:v=>{CC.hair=v;ccRefresh()},cchc:v=>{CC.hc=v;ccRefresh()},cceyes:v=>{CC.eyes=v;ccRefresh()},
 ccslot:v=>{CC.slot=+v;renderSlots()},
 start:()=>{const o=loadSave(CC.slot);if(o&&!$('pStart')._confirm){$('pStart')._confirm=1;toast('Bu kayıt yuvası dolu. Üzerine yazmak için tekrar "Maceraya Başla"ya bas.');return}$('pStart')._confirm=0;startGame(null)},
 load:v=>{CC.slot=+v;startGame(+v)},
 del:v=>{if($('slots')._del!==v){$('slots')._del=v;toast('Silmek için tekrar "Sil"e bas');return}try{localStorage.removeItem(SAVEKEY(+v))}catch(e){}$('slots')._del=null;renderSlots()},
 newgame:()=>{$('titleMain').hidden=true;$('creator').hidden=false;ccRefresh()},
 back:()=>{$('titleMain').hidden=false;$('creator').hidden=true}
};
function buildCreator(){
 const row=(k,list,names)=>list.map(v=>'<button class="chip" data-act="cc'+k+':'+v+'">'+(names?names[v]||v:v)+'</button>').join('');
 $('ccCls').innerHTML=Object.keys(CLS).map(k=>'<button class="chip big" data-act="cccls:'+k+'" style="--cc:'+CLS[k].col+'">'+CLS[k].name+'</button>').join('');
 $('ccSex').innerHTML=row('sex',['m','f'],{m:'Erkek',f:'Kadın'});
 $('ccSkin').innerHTML=SKINS.map(v=>'<button class="chip sw" data-act="ccskin:'+v+'" style="background:'+({light:'#f1c6a0',amber:'#e0a56a',olive:'#c49a6c',bronze:'#a5714a',brown:'#7a4a2e',black:'#4a2c1e'}[v])+'"></button>').join('');
 $('ccHair').innerHTML=row('hair',HAIRS,HAIRN);$('ccHc').innerHTML=row('hc',HAIRC,HAIRCN);$('ccEyes').innerHTML=row('eyes',EYES,{blue:'Mavi',brown:'Kahve',green:'Yeşil',gray:'Gri'});
}
function toTitle(){
 G.scene='title';G.bt=null;G.p=null;closeAll();setBattleUI(false);MAPUI.forEach(id=>$(id).hidden=true);$('pStart').classList.add('open');$('titleMain').hidden=false;$('creator').hidden=true;renderSlots();music('main_menu');
}
async function startGame(slot){
 let p;
 if(slot!=null){const o=loadSave(slot);if(!o){toast('Kayıt bulunamadı');return}p=restorePlayer(o);G.slot=slot}
 else{p=newPlayer(CC.cls,(($('pName')&&$('pName').value)||CC.name||'').trim().slice(0,16)||'Kahraman',ccLookObj());recalc(p);G.slot=CC.slot}
 G.p=p;G.won=p.qdone.includes('q'+(ZONES.length-1)+'_m6');G.wonShown=G.won;G.scene='loading';G.selItem=null;G.bt=null;G.trans=null;G.mouse.hold=false;
 closeAll();$('pStart').classList.remove('open');$('pVic').classList.remove('open');$('pDead').classList.remove('open');setBattleUI(false);MAPUI.forEach(id=>$(id).hidden=false);
 buildBar();
 await enterZone(cl(p.zone,0,ZONES.length-1),slot!=null?p.x:null,slot!=null?p.y:null);
 G.scene='play';
 if(slot==null){setTimeout(()=>{if(G.scene==='play')toast(ZONES[0].name+"'ye hoş geldin, "+esc(G.p.name)+'.')},800);setTimeout(()=>{if(G.scene==='play')toast(ZONES[0].npcs[0].n+' seni bekliyor.')},3800)}
}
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
