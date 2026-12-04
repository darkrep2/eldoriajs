/* ================= Ses ve müzik ================= */
const AUD={vol:{music:.5,sfx:.7},muted:false,cur:null,curName:null,fadeT:null,unlocked:false,pool:{}};
try{const s=JSON.parse(localStorage.getItem('eldoria_audio')||'null');if(s)Object.assign(AUD.vol,s.vol),AUD.muted=!!s.muted}catch(e){}
function saveAudio(){try{localStorage.setItem('eldoria_audio',JSON.stringify({vol:AUD.vol,muted:AUD.muted}))}catch(e){}}
function music(name,loop=true){
 if(G.testFast)return;
 if(AUD.curName===name&&AUD.cur&&!AUD.cur.paused)return;
 const old=AUD.cur;AUD.curName=name;
 const a=new Audio('assets/music/'+name+'.ogg');a.loop=loop;a.volume=0;AUD.cur=a;
 if(AUD.unlocked&&!AUD.muted)a.play().catch(()=>{});
 const target=()=>AUD.muted?0:AUD.vol.music;let t=0;
 clearInterval(AUD.fadeT);AUD.fadeT=setInterval(()=>{t+=.05;a.volume=Math.min(target(),t*target()/0.8||0);if(old){old.volume=Math.max(0,old.volume-.06);if(old.volume<=0.01){old.pause()}}if(t>=1&&(!old||old.paused))clearInterval(AUD.fadeT)},50);
}
function musicStop(){if(AUD.cur){AUD.cur.pause();AUD.cur=null;AUD.curName=null}}
function unlockAudio(){if(AUD.unlocked)return;AUD.unlocked=true;if(AUD.cur&&!AUD.muted)AUD.cur.play().catch(()=>{})}
function setMuted(m){AUD.muted=m;if(AUD.cur){AUD.cur.volume=m?0:AUD.vol.music;if(!m&&AUD.unlocked)AUD.cur.play().catch(()=>{})}saveAudio()}
function sfx(name,vol){
 if(G.testFast||AUD.muted||!AUD.unlocked||!name)return;
 const p=AUD.pool[name]||(AUD.pool[name]=[]);let a=p.find(x=>x.paused||x.ended);
 if(!a){if(p.length>4)return;a=new Audio('assets/sfx/'+name+'.ogg');p.push(a)}
 a.volume=Math.min(1,AUD.vol.sfx*(vol||1));try{a.currentTime=0}catch(e){}a.play().catch(()=>{});
}
// Arayüz için küçük sentez sesleri
let AC=null;
const ELSFX={phys:'sword-1',fire:'fire',ice:'magic-missile-2',thun:'lightning',earth:'rumble',wind:'magic-faeriefire',holy:'magic-holy-1',dark:'magic-dark'};
const BATTLE_MUS=['battle','frantic','casualties_of_war','breaking_the_chains'];
/* ---------------- 7) SES TASARIMI (Kenney CC0, OpenGameArt CC0/CC-BY/CC-BY-SA) ---------------- */
const SNDA={
 'fanfare-short':['j_level'],'gold':['coin1','coin2','coin3','coin4'],'coins':['coin1','coin2','coin3','coin4'],'mace':['forge1','forge2'],'miss-2':['fail'],'miss-1':['swing'],
 'magic-holy-1':['holy1','holy2','holy3'],'magic-faeriefire':['spell1','buff1'],'heal':['heal1','heal2'],'potion':['potion'],'open-chest':['chest'],'hiss-big':['roar1','roar2','roar3'],
 'rumble':['charge'],'flame-big':['firebig'],'lightning':['zap1','zap2','zap3','zap4'],'magic-dark':['dark1','dark2','dark3'],'magic-dark-big':['dark2'],'sword-1':['blade1','blade2','blade3'],
 'human-hit-1':['hit1','hit2','hit3'],'human-hit-2':['hit2'],'fire':['fire1','fire2','fire3'],'magic-missile-2':['ice1','ice2','ice3'],'magic-missile-1':['spell2','zap3'],'explosion':['explode'],
 'fanfare-win':['j_win'],'fanfare-epic':['j_epic'],'fanfare-quest':['j_quest'],'fanfare-ach':['j_ach'],'fanfare-lose':['j_lose'],'fanfare-rare':['j_rare'],'fanfare-puz':['j_puz'],'human-die-1':['cdie1','monster'],'orc-die-1':['monster','roar2'],'skeleton-die-1':['cdie1'],'club':['hit2','hit3'],'axe':['chop1','chop2']};
Object.assign(ELSFX,{phys:'sword-1',fire:'fire',ice:'magic-missile-2',thun:'lightning',earth:'k:earth1|earth2|earth3',wind:'k:wind1|wind2|wind3',holy:'magic-holy-1',dark:'magic-dark'});
{const _sfx=sfx;sfx=function(name,vol){if(!name)return;let L=SNDA[name];if(!L&&String(name).startsWith('k:'))L=name.slice(2).split('|');
 if(L)return _sfx('k/'+L[Math.floor(Math.random()*L.length)],vol);return _sfx(name,vol)}}
// arayüz tıklamaları: sentez "bip" yerine yumuşak tık
let _clk=0;
const uiClick=()=>{const n=performance.now();if(n-_clk<90)return;_clk=n;sfx('k:ui_click1|ui_click2|ui_click3',.3)};
function blip(){uiClick()}
document.addEventListener('mousedown',e=>{const b=e.target.closest&&e.target.closest('#ui button,#ui .chip,#ui .cell,#ui .slot,#ui .wcard,#ui .hcard');if(b&&!b.disabled)uiClick()},true);
// pencere açılış/kapanış, zafer/yenilgi müzikleri
{const seen=new Map();const mo=new MutationObserver(ms=>{for(const m of ms){const el=m.target;if(!el.classList||!el.classList.contains('panel'))continue;const on=el.classList.contains('open'),was=seen.get(el)||false;if(on===was)continue;seen.set(el,on);
  if(on){if(el.id==='pVic')sfx('fanfare-win',.8);else if(el.id==='pDead')sfx('fanfare-lose',.8);else if(el.id!=='pStart')sfx('k:ui_open',.45)}else if(el.id!=='pStart'&&el.id!=='pVic')sfx('k:ui_close',.35)}});
 mo.observe($('ui'),{subtree:true,attributes:true,attributeFilter:['class']})}
/* ---------------- 2) SES YÖNLENDİRMELERİ (paket 3 — yoksa eski seslere düşer) ---------------- */
const SND2={fsplash:['fish/splash'],freel:['fish/reeltick'],fcatch:['fish/point_special','fish/point_normal'],ffail:['fish/uhoh'],
 win:['fsl/win6'],lose:['fsl/Jingle_Lose_00'],ach:['fsl/Jingle_Achievement_00'],lvl:['lvlup/glassbell'],
 quest:['winj/WinStrings','winj/WinFantasia'],puz:['winj/WinHarpsichord','winj/WinFantasia'],rare:['fsl/Dragon_Growl_00','fsl/Dragon_Growl_01'],gob:['fsl/Goblin_00','fsl/Goblin_02','fsl/Goblin_04'],
 event:['winj/WinVibraphone'],sword:['flesh/sword-1a','flesh/sword-1b','flesh/sword-arm-2a','flesh/sword-arm-2b'],pierce:['flesh/piercing-1a','flesh/piercing-1b','flesh/piercing-arm-2a'],
 blunt:['flesh/hammer-1a','flesh/hammer-1b','flesh/punch_1a','flesh/punch_1b'],spell:['fsl/Spell_00','fsl/Spell_01','fsl/Spell_02','fsl/Spell_04'],gold:['fsl/Pickup_Gold_00','fsl/Pickup_Gold_01','fsl/Pickup_Gold_02','fsl/Pickup_Gold_03'],
 bag:['fsl/Inventory_Open_00'],trap:['fsl/Trap_00','fsl/Trap_01','fsl/Trap_02'],epic:['lvlup/orchestra'],step:['fsl/Footstep_Dirt_00','fsl/Footstep_Dirt_01','fsl/Footstep_Dirt_02','fsl/Footstep_Dirt_03','fsl/Footstep_Dirt_04','fsl/Footstep_Dirt_05'],
 water:['fsl/Footstep_Water_00','fsl/Footstep_Water_01','fsl/Footstep_Water_02'],item:['virix/Item2A'],menu:['virix/Menu2A']};
const SND2FB={fsplash:'k/splash1',freel:'k/ui_click1',fcatch:'k/j_rare',ffail:'k/fail',win:'k/j_win',lose:'k/j_lose',ach:'k/j_ach',lvl:'k/j_level',quest:'k/j_quest',puz:'k/j_puz',rare:'k/roar1',gob:'k/monster',event:'k/j_rare',
 sword:'k/blade1',pierce:'k/blade2',blunt:'k/hit1',spell:'k/spell1',gold:'k/coin1',bag:'k/ui_open',trap:'k/lock',epic:'k/j_epic',step:'k/step1',water:'k/splash2',item:'k/ui_ok',menu:'k/ui_click1'};
var HAS_SND2=false;
{const a=new Audio();a.oncanplaythrough=()=>{HAS_SND2=true};a.onerror=()=>{HAS_SND2=false};a.preload='auto';a.src='assets/sfx/n/fish/splash.ogg'}
{const _s=sfx;sfx=function(name,vol){if(name&&String(name).startsWith('k2:')){const L=name.slice(3).split('|');const k=L[Math.floor(Math.random()*L.length)];
  if(HAS_SND2&&SND2[k]){const a=SND2[k];return _s('n/'+a[Math.floor(Math.random()*a.length)],vol)}return _s(SND2FB[k]||'k/ui_click1',vol)}return _s(name,vol)}}
Object.assign(SNDA,{'fanfare-win':null,'fanfare-lose':null});
{const _s=sfx;const MAP={'fanfare-win':'k2:win','fanfare-lose':'k2:lose','fanfare-ach':'k2:ach','fanfare-short':'k2:lvl','fanfare-quest':'k2:quest','fanfare-puz':'k2:puz','fanfare-rare':'k2:rare|event','fanfare-epic':'k2:epic',
  'sword-1':'k2:sword','human-hit-1':'k2:pierce|sword','gold':'k2:gold','coins':'k2:gold','miss-1':'k:swing'};
 sfx=function(name,vol){if(MAP[name])return _s(MAP[name],vol);return _s(name,vol)}}
/* ---------------- 15) VURUŞ SESLERİ: silah/element sesi + yaratığın kendi sesi ---------------- */
const CV=(dir,arr)=>arr.map(n=>'c/'+dir+'/'+n);
const VOX={
 beast:{hurt:CV('cr1',['grunt_01','grunt_02','grunt_03','barking_01']).concat(['c/single/wolf_monster_6_1']),die:CV('cr1',['howl']).concat(CV('cr2',['die_01','die_02']))},
 boar:{hurt:CV('cr1',['grunt_04','grunt_05','snore']).concat(CV('cr2',['grunt_06','grunt_07'])),die:CV('cr2',['die_03','grunt_08'])},
 slime:{hurt:CV('cr2',['slime_01','slime_02','slime_03','slime_04','slime_05']).concat(CV('cr1',['burble_01','burble_02'])),die:CV('cr2',['slime_06','slime_07','slime_08'])},
 bug:{hurt:CV('cr1',['bug_01','bug_02','bug_03','bug_04']).concat(CV('cr2',['bug_05','bug_06','bug_07'])),die:CV('cr2',['bug_10','bug_11','bug_12','bug_13'])},
 bat:{hurt:CV('cr1',['cute_03','cute_05','scream_01']),die:CV('cr1',['scream_02','cute_08'])},
 golem:{hurt:CV('cr2',['stomp_01']).concat(CV('ogm2',['monster-3','monster-9'])),die:CV('ogm',['monster-5','monster-8'])},
 undead:{hurt:CV('single',['skeleton_sounds_1','skeleton_sounds_2','skeleton_sounds_3','skeleton_sounds_4','bonessoundfx_1']),die:CV('single',['skeleton_sounds_7','skeleton_sounds_8','skeleton_sounds_9'])},
 zombie:{hurt:CV('zsk',['zombieyell1','zombieyell2','zombieyell3','zombieyell4','zombieyell5']),die:CV('zsk',['zombiedeath1','zombiedeath2','zombiedeath3','zombiedeath4'])},
 ghost:{hurt:CV('single',['ghoul_sounds_small_1','ghoul_sounds_small_2','ghoul_sounds_small_3','ghoul_sounds_small_4']),die:CV('single',['ghoul_sounds_small_8','ghoul_sounds_small_9','ghoul_sounds_small_10'])},
 troll:{hurt:CV('cr1',['troll_01','troll_02','troll_03']).concat(CV('single',['troll_roars_0_2'])),die:CV('single',['troll_roars_0_1','troll_roars_0_4'])},
 goblin:{hurt:['n/fsl/Goblin_01','n/fsl/Goblin_03'],die:['n/fsl/Goblin_00','n/fsl/Goblin_04']},
 dragon:{hurt:CV('cr1',['roar_01','roar_02']).concat(CV('cr2',['roar_04'])),die:['n/fsl/Dragon_Growl_00','n/fsl/Dragon_Growl_01']},
 demon:{hurt:CV('ogm',['monster-1','monster-2','monster-3','monster-4']).concat(CV('jal',['monstercreaturesvoicesound001','monstercreaturesvoicesound003'])),die:CV('ogm',['monster-6','monster-7','monster-9','monster-10'])},
 alien:{hurt:CV('cr1',['alien_01','alien_02','alien_03','alien_04']).concat(CV('cr2',['alien_07','alien_08'])),die:CV('cr2',['alien_10','alien_11','alien_12'])},
 plant:{hurt:CV('cr1',['spit_01','spit_02','misc_03']),die:CV('cr1',['spit_03','misc_05'])},
 human_m:{hurt:CV('zsk',['humanyell1','humanyell2','humanyell3','humanyell4','humanyell5']),die:CV('zsk',['humandeath1','humandeath2'])},
 human_f:{hurt:CV('single',['female_hurt_grunts_groans_1_1','female_hurt_grunts_groans_1_2','female_hurt_grunts_groans_1_3','female_hurt_grunts_groans_1_4']),die:CV('single',['female_hurt_grunts_groans_1_6','female_hurt_grunts_groans_1_7'])}};
function voxKind(u){if(u._vk)return u._vk;let k;
 if(u.side==='p'){const sex=u.isP?(G.p.look&&G.p.look.sex):(u.ch&&u.ch.L&&u.ch.L.sex);k=sex==='f'?'human_f':'human_m'}
 else{const d=u.d||{},n=((d.n||'')+' '+(u.type||'')).toLocaleLowerCase('tr'),b=d.b||'';
  k=/goblin/.test(n)?'goblin':/trol|ogre|dev\b/.test(n)?'troll':/iskelet|kemik|skelet|wight/.test(n)||b==='wight'?'undead':/zombi|ceset|hortlak|ghoul|gul/.test(n)?'zombie':
   b==='ghost'||/hayalet|ruh|wraith|tayf|gölge/.test(n)?'ghost':b==='dragon'||/ejder|drake|wyrm/.test(n)?'dragon':b==='slime'||/balçık/.test(n)?'slime':
   ['bee','spider','lurker','worm'].includes(b)||/örümcek|arı|böcek|akrep|solucan/.test(n)?'bug':b==='bat'?'bat':b==='golem'||/golem|taş|kaya/.test(n)?'golem':
   ['wolf','rimehound','bear','deer'].includes(b)||/kurt|tazı|ayı|kaplan|aslan/.test(n)?'beast':['boar','mudboar'].includes(b)||/domuz/.test(n)?'boar':
   ['flower','pumpking'].includes(b)?'plant':b==='eyeball'||/hiçlik|boşluk|göz/.test(n)?'alien':['snake','frogman'].includes(b)?'alien':
   /ork|iblis|şeytan|canavar|hükümdar|lord|kral/.test(n)||u.boss?'demon':d.L?'human_m':'demon'}
 return u._vk=k}
function voiceOf(u,kind){const V=VOX[voxKind(u)];if(!V)return;const L=V[kind]||V.hurt;sfx(pick(L),kind==='die'?.6:.42)}
let _vlast=0;
function hitSound(u,t,el,spec,r){
 // 1) silah / element sesi
 if(el&&el!=='phys')sfx(ELSFX[el],.7);
 else if(u.style==='shoot'||(u.side==='p'&&u.style==='shoot'))sfx('k2:pierce',.7);
 else if(u.style==='cast')sfx('k2:spell',.55);
 else if(u.side==='e'&&!u.d.L)sfx('k2:blunt',.55);                       // pençe, diş, gövde
 else{sfx('k2:sword',.7);if(t.side==='p'||(t.d&&t.d.L))sfx('k:plate1|plate2',.25)}  // metal metale
 // 2) hedefin sesi (her vuruşta değil)
 const now=performance.now();if(now-_vlast>260&&(Math.random()<.6||r.crit)){_vlast=now;setTimeout(()=>voiceOf(t,'hurt'),70)}}
/* ---------------- 17) BÖLGE ATMOSFERLERİ: ortam sesi, müzik, element ve durum etkileri ---------------- */
const ATMO={
 meadow:{n:'Esen Bahar',fx:{wind:.1,earth:.05},st:{},amb:'birds',night:'crickets',mus:['field_of_dreams']},
 forest:{n:'Kadim Orman',fx:{earth:.15,fire:-.05},st:{poison:1.25},amb:'birds',night:'crickets',mus:['woodland_fantasy','dark_forest']},
 cave:{n:'Yankılanan Karanlık',fx:{dark:.15,earth:.1,holy:-.1},st:{blind:1.3},amb:'dungeon',mus:['cave_theme']},
 desert:{n:'Kavurucu Sıcak',fx:{fire:.2,ice:-.2},st:{burn:1.35,freeze:.6},amb:'windwoosh',night:'crickets',mus:['caravan','eternal_sands']},
 swamp:{n:'Zehirli Pus',fx:{earth:.1,thun:.1,fire:-.1},st:{poison:1.5,slow:1.25},amb:'swamp',mus:['spooky_dungeon']},
 canyon:{n:'Kızgın Rüzgâr',fx:{wind:.15,earth:.15},st:{bleed:1.25},amb:'windwoosh',mus:['eternal_sands']},
 snow:{n:'Dondurucu Soğuk',fx:{ice:.25,fire:-.15},st:{freeze:1.5,burn:.6},amb:'windwoosh',mus:[]},
 coast:{n:'Tuzlu Rüzgâr',fx:{thun:.2,wind:.1,fire:-.1},st:{stun:1.2},amb:'waves',mus:['path_to_lake_land']},
 cursed:{n:'Lanetli Hava',fx:{dark:.2,holy:-.15},st:{blind:1.2,atkdn:1.3},amb:'dark_ambience-2',mus:['spooky_dungeon']},
 volcano:{n:'Kavrulmuş Toprak',fx:{fire:.3,ice:-.25},st:{burn:1.6,freeze:.5},amb:'fire',mus:[]},
 sky:{n:'İnce Hava',fx:{wind:.25,thun:.15,earth:-.15},st:{},amb:'windwoosh',mus:['mystical_theme']},
 crystal:{n:'Rün Yankısı',fx:{ice:.15,thun:.15,holy:.1},st:{freeze:1.25},amb:'drip',mus:['mystical_theme']},
 shadow:{n:'Gölge Örtüsü',fx:{dark:.3,holy:-.2},st:{blind:1.4},amb:'dark_ambience-1',mus:[]},
 dragon:{n:'Ejder Nefesi',fx:{fire:.25,ice:-.1},st:{burn:1.4},amb:'fire',mus:[]},
 citadel:{n:'Kıyamet Gölgesi',fx:{dark:.15,holy:.15},st:{stun:1.2},amb:'evil_temple',mus:[]},
 void:{n:'Hiçliğin Fısıltısı',fx:{dark:.25,holy:.1,wind:-.1},st:{sleep:1.3},amb:'dark_ambience-4',mus:['winds_of_stories']}};
const atmo=()=>ATMO[(G.Z&&G.Z.theme)||'meadow']||ATMO.meadow;
function atmoTxt(){const A=atmo(),a=[];for(const k in A.fx)a.push(EL[k].n+' '+(A.fx[k]>0?'+':'')+Math.round(A.fx[k]*100)+'%');for(const k in A.st)a.push(ST[k].n+' şansı '+(A.st[k]>1?'+':'')+Math.round((A.st[k]-1)*100)+'%');return a.join(', ')}
// bölge müziği: eski parçalarla dönüşümlü yeni parçalar
{const _m=music;music=function(name,loop){try{if(G.Z&&name===G.Z.music&&G.scene!=='title'){const L=atmo().mus;if(L&&L.length){const all=[G.Z.music].concat(L);name=all[(G.zi||0)%all.length]}}}catch(e){}return _m.call(this,name,loop)}}
// ortam sesi kanalı
const AMB2={a:null,name:null};
function ambTarget(){if(!G.Z||G.scene==='title'||!G.p)return null;const A=atmo();const night=typeof isNight==='function'&&isNight();return (night&&A.night)?A.night:A.amb}
const AMBV={birds:.28,crickets:.35,windwoosh:.5,waves:.6,fire:.55,swamp:.5,dungeon:.7,drip:.6};
function ambVol(){const base=(AUD.muted||!AUD.unlocked?0:AUD.vol.sfx*.32)*(AMBV[AMB2.name]||.6)*(AMB2.gate==null?1:AMB2.gate);return G.bt?base*.35:document.querySelector('.panel.open')?base*.7:base}
setInterval(()=>{const want=ambTarget();if(want!==AMB2.name){const old=AMB2.a;AMB2.name=want;AMB2.a=null;if(old){const f=setInterval(()=>{old.volume=Math.max(0,old.volume-.04);if(old.volume<=.01){old.pause();clearInterval(f)}},60)}
  if(want){const a=new Audio('assets/amb/'+want+'.ogg');a.loop=true;a.volume=0;AMB2.a=a;a.play().catch(()=>{})}}
 const a=AMB2.a;if(a){if(a.paused&&AUD.unlocked&&!AUD.muted)a.play().catch(()=>{});const tv=ambVol();a.volume+=(tv-a.volume)*.15}},150);
