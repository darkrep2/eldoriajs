/* ================= SIRA TABANLI SAVAŞ ================= */
const ABORT={abort:1};
const wait=ms=>G.testFast?Promise.resolve():sleepMs(ms/(G.speed||1));
function tween(o,k,to,ms,ease){if(G.testFast||!G.bt){o[k]=to;return Promise.resolve()}return new Promise(res=>{G.bt.tw.push({o,k,from:o[k],to,t:0,dur:Math.max(.01,ms/(G.speed||1)/1000),res,ease})})}
const HEROPOS=[[470,490],[355,415],[360,560],[245,470]];
const FOEPOS={1:[[930,480]],2:[[880,420],[910,540]],3:[[870,475],[1010,400],[1020,535]],4:[[860,415],[880,545],[1030,395],[1050,520]],5:[[850,470],[960,390],[975,535],[1095,450],[1120,560]],6:[[840,420],[850,555],[970,480],[1080,390],[1100,525],[1185,455]]};
const FOESLOTS=[[1000,400],[860,430],[1010,535],[860,545],[1120,470],[780,490]];
function mkHeroUnit(p){
 const u={side:'p',isP:true,id:'p',name:p.name,lvl:p.lvl,maxHp:p.maxHp,hp:p.hp,maxMp:p.maxMp,mp:p.mp,atk:p.atk,def:p.def,spd:p.spd,crit:p.crit,critd:p.critd,attEl:p.attEl,life:p.life,eva:p.eva,regenF:p.regen,
  weak:[],res:[],imm:[],eres:p.eres||{},st:{},guard:false,alive:p.hp>0,skills:heroSkills(p),rage:!!CLS[p.cls].rage,pv:p.pv||{},style:CLS[p.cls].style,ref:p,cls:p.cls,res_n:CLS[p.cls].res,ch:p.ch,rar:maxRarity(p)};
 if(u.rage){u.maxMp=100;u.mp=Math.max(0,Math.min(100,Math.round(p.rage||0)))}
 return u
}
function mkAllyUnit(id,a,lvl){
 const A=ALLY[id],s=allyStats(id,lvl);
 return{side:'p',isP:false,id,name:A.n.split(' ').slice(-1)[0],full:A.n,lvl,maxHp:s.maxHp,hp:cl(a.hp,0,s.maxHp),maxMp:s.maxMp,mp:cl(a.mp,0,s.maxMp),atk:s.atk,def:s.def,spd:s.spd,crit:s.crit,critd:s.critd,attEl:'phys',life:0,eva:0,
  weak:[],res:[],imm:[],eres:{},st:{},guard:false,alive:a.hp>0,skills:A.sk.filter(k=>k.lv<=lvl),style:A.style,ref:a,res_n:'Mana',ch:charSprite(A.look),rar:A.gacha?A.rar-1:-1};
}
const AFFX={giant:['Dev','#ffb070'],swift:['Hızlı','#9ef0ff'],vamp:['Vampirik','#ff5a5a'],fire:['Ateşli','#ff8a3a'],ice:['Buzul','#9ad8ff'],thorn:['Diken Zırhlı','#b0ff7a'],stone:['Taş Derili','#c8b89a'],fury:['Öfkeli','#ff4070'],venom:['Zehirli','#8aff6a']};
function rollAff(zi){const n=zi<3?1:zi<10?(Math.random()<.4?2:1):(Math.random()<.5?2:Math.random()<.3?3:1);const ks=Object.keys(AFFX),o=[];while(o.length<n){const k=pick(ks);if(!o.includes(k))o.push(k)}return o}
function affName(a){return a.map(k=>AFFX[k][0]).join(' ')}
function newFoe(type,lvl,elite,added,aff){const f=newFoe0(type,lvl,elite,added);if(aff&&aff.length){f.aff=aff;f.name=affName(aff)+' '+f.d.n;
  if(aff.includes('giant')){f.maxHp=f.hp=Math.round(f.maxHp*1.4);f.big=1.2}if(aff.includes('swift')){f.spd*=1.4;f.eva+=10}if(aff.includes('stone'))f.def*=1.7;if(aff.includes('fury'))f.atk*=1.22;if(aff.includes('fire')){f.weak=f.weak.filter(x=>x!=='fire');if(!f.res.includes('fire'))f.res=f.res.concat('fire')}if(aff.includes('ice')){f.weak=f.weak.filter(x=>x!=='ice');if(!f.res.includes('ice'))f.res=f.res.concat('ice')}}return f}
function newFoe0(type,lvl,elite,added){
 const d=EN[type],s=foeStats(d,lvl,elite);
 return{side:'e',type,d,name:(elite?'Elit ':'')+d.n,lvl,elite:!!elite,boss:!!d.boss,maxHp:s.maxHp,hp:s.maxHp,mp:999,atk:s.atk,def:s.def,spd:s.spd,crit:6,critd:50,attEl:'phys',
  weak:d.weak||[],res:d.res||[],imm:d.imm||[],eres:{},st:{},guard:false,alive:true,acts:d.acts||1,used:{},added:!!added,charging:null,phased:false,atkMul:1,eva:d.fly?8:0};
}
function battleScale(d){return Math.min(Math.max(2,Math.min(3.4,78/monH(d,1))),(d.boss?330:210)/monH(d,1),(d.boss?460:270)/monW(d,1))}
function placeUnit(u,x,y){Object.assign(u,{x,y,ox:0,oy:0,alpha:1,flash:0,rot:0,t:Math.random()*5,anim:null,sc:u.side==='e'?battleScale(u.d)*(u.big||1):2})}
/* ---- başlat ---- */
async function startBattle(e,adv){if($('pPuz'))$('pPuz').classList.remove('open');
 const p=G.p;if(G.scene!=='play'||G.bt||G.trans)return;
 G.scene='battleIntro';
 let group=e.custom?e.custom.map(g=>({type:g.type,lvl:g.lvl,elite:g.elite,cg:1})):[e];
 if(!e.custom&&(e.boss||e.d.fb)){(e.d.mm||[]).slice(0,2).forEach(t=>group.push({type:t,lvl:Math.max(1,e.lvl-2),extra:1}));if(e.d.mm&&e.d.mm.length===1)group.push({type:e.d.mm[0],lvl:Math.max(1,e.lvl-2),extra:1})}
 if(!e.custom&&!e.solo&&!e.boss&&!e.d.fb&&!e.d.mimic&&!e.duel){const P=G.p,cand=G.enemies.filter(o=>o!==e&&!o.solo&&!o.boss&&!o.d.fb&&!o.d.mimic&&!o.dead&&o.st!=='ret'&&(dst(o,e)<120||(o.st==='chase'&&dst(o,P)<230))).sort((a,b)=>dst(a,P)-dst(b,P));
  for(const o of cand){if(group.length>=(typeof packCap==='function'?packCap():4))break;group.push(o)}}
 const foes=group.map(g=>g.extra?newFoe(g.type,g.lvl,false,true):g.cg?newFoe(g.type,g.lvl,g.elite,false,g.elite?rollAff(G.zi):null):Object.assign(newFoe(g.type,g.lvl,g.elite,false,g.aff),{map:g}));
 // kalabalık savaş: 2-4 düşmanlık gruplarda düşman başına hasar ve can azalır (tek düşmanla aynı tehlikeyi tutar)
 if(!e.boss&&!(e.d&&e.d.fb)&&foes.length>1){const k=PACK[Math.min(4,foes.length)];for(const f of foes){f.atk=Math.round(f.atk*k[0]);f.maxHp=f.hp=Math.round(f.maxHp*k[1])}}
 foes.forEach(mechInit);riftApplyMods(foes);
 if(p.hp<=0)p.hp=1;
 if(p.lookDirty)await refreshPlayerSprite();
 const heroes=[mkHeroUnit(p)];
 for(const id of p.team.filter(id=>!ALLY[id].gacha||p.lvl>=GLVL).slice(0,allySlots(p))){const a=p.allies[id];if(a)heroes.push(mkAllyUnit(id,a,p.lvl))}
 // takım ölçeklemesi: savaşa giren her yoldaş düşmanların canını ve hasarını artırır (takım yine rahattır ama yoldaşa bırakıp geçilmez)
 {const k=heroes.length-1;if(k>0)for(const f of foes){f.maxHp=f.hp=Math.round(f.maxHp*(1+PARTY.hp*k));f.atk=Math.round(f.atk*(1+PARTY.atk*k))}}
 await Promise.all(heroes.filter(h=>!h.isP).map(h=>preloadLook(ALLY[h.id].look)).concat(foes.map(f=>monPre(f.d))));
 heroes.forEach((u,i)=>placeUnit(u,HEROPOS[i][0],HEROPOS[i][1]));
 if(foes.length>=5&&!foes[0].boss)foes.forEach(f=>f.big=(f.big||1)*.78);
 const pos=foes[0].boss?[[1000,505],[840,410],[850,560],[1150,420]]:FOEPOS[Math.min(6,foes.length)].map(q=>[q[0]+rnd(-10,10),q[1]+rnd(-6,6)]);foes.forEach((u,i)=>{placeUnit(u,pos[i][0],pos[i][1]);const k=p.bes[u.type]||(p.bes[u.type]={k:0,sc:0});k.seen=1});
 MT.list=[];MT.depth=0;
 G.bt={heroes,foes,all:heroes.concat(foes),round:0,adv,tw:[],fx:[],summonUsed:false,pending:null,targeting:null,msg:'',msgT:0,order:[],active:null,abort:false,
  boss:foes.some(f=>f.boss),hover:null,flee:false,kills:[],intro:1,banner:null,summon:null,bg:e.bg||G.Z.theme,mapE:e};
 p.dest=null;p.target=null;p.pend=null;G.recall=null;G.mouse.hold=false;closeAll(true);
 // geçiş efekti
 G.transFx={t:0,dur:G.testFast?0:.9,snap:G.testFast?null:snapCanvas()};
 if(!G.testFast){if(e.boss)sfx('hiss-big');music(G.bt.boss?(G.Z.boss==='azhrakal'?'heroes_rite':pick(['battle-epic','the_dangerous_symphony'])):pick(BATTLE_MUS))}
 await wait(650);
 G.scene='battle';setBattleUI(true);buildPartyCards();
 runBattle().catch(err=>{if(err!==ABORT){console.error(err);try{endBattle('error')}catch(e2){}}});
}
function snapCanvas(){const c=$('cv'),s=mk(c.width,c.height);s.getContext('2d').drawImage(c,0,0);return s}
async function runBattle(){
 const bt=G.bt;
 // giriş: birimler kayarak gelir
 for(const u of bt.all){u.ox=u.side==='p'?-500:500}
 for(const u of bt.all)tween(u,'ox',0,600);
 bt.msg=bt.boss?'BOSS: '+bt.foes[0].d.n:(bt.foes.length>1?bt.foes.length+' düşman karşına çıktı!':bt.foes[0].name+' karşına çıktı!');bt.msgT=2.4;
 if(bt.boss)bt.banner={s:bt.foes[0].d.n,t:2.2,col:'#ff8a5a',sub:'BOSS SAVAŞI'};
 await wait(900);chk();
 {const ms=[...new Set(bt.foes.flatMap(f=>f.mech||[]))];if(ms.length){setMsg('Dikkat: '+ms.map(m=>MECH[m].ic+' '+MECH[m].n).join(', ')+'',3.2);await wait(G.testFast?0:900)}}
 if(bt.adv==='player'){bt.msg='İlk hamle sende!';bt.msgT=1.5}
 registerPassives(bt.heroes.find(h=>h.isP));
 assignRows(bt.foes);for(const f of bt.foes)planIntent(f);
 await emit('battleStart',{});
 while(true){
  bt.round++;
  const first=bt.round===1&&bt.adv==='player';
  const keyOf=u=>u.spd*(u.st.haste?1.5:1)*(u.st.slow?.6:1)*rnd(.92,1.08)+(first&&u.side==='p'?1e4:0);
  let order=bt.all.filter(u=>u.alive).flatMap(u=>Array(u.acts||1).fill(u));
  const key=new Map();bt.all.forEach(u=>key.set(u,keyOf(u)));order.sort((a,b)=>key.get(b)-key.get(a));
  bt.order=order.slice();
  while(bt.order.length){
   const u=bt.order.shift();chk();if(!u.alive)continue;
   bt.active=u;await takeTurn(u);chk();
   const r=checkEnd();if(r){await finish(r);return}
   if(bt.flee){await finish('flee');return}
  }
  bt.active=null;
 }
}
function chk(){if(!G.bt||G.bt.abort)throw ABORT}
function checkEnd(){const bt=G.bt;if(!bt.heroes.some(h=>h.alive))return 'lose';if(!bt.heroes[0].alive&&!bt.heroes.some(h=>h.alive))return 'lose';if(!bt.foes.some(f=>f.alive))return 'win';return null}
async function takeTurn(u){
 const bt=G.bt;u.guard=false;if(u.side==='p')cdTick(u);
 await runDelayed(u);await emit('turnStart',{src:u});if(!u.alive)return;
 for(const k of ['burn','poison','bleed']){if(u.st[k]){const d=Math.max(1,Math.ceil(u.maxHp*ST[k].dot*(u.boss?.4:1)*(u.side==='e'&&G.p.pv&&G.p.pv.dot?1+G.p.pv.dot:1)));await dealRaw(u,d,ST[k].c,ST[k].n);if(!u.alive)return}}
 if(u.st.regen){await healUnit(u,Math.ceil(u.maxHp*ST.regen.hot))}
 if(u.regenF&&u.alive&&u.hp<u.maxHp){u.hp=Math.min(u.maxHp,u.hp+u.regenF)}
 let skip=null;for(const k of ['freeze','stun','sleep'])if(u.st[k])skip=k;
 if(skip){popup(u,ST[skip].n+'!',ST[skip].c,18);setMsg(u.name+' hareket edemiyor ('+ST[skip].n+')');await wait(650);await emit('turnEnd',{src:u});endTurn(u);return}
 if(u.side==='p'){
  const pv=u.pv||{};if(!u.rage)u.mp=Math.min(u.maxMp,u.mp+Math.round(u.maxMp*((u.isP?(typeof RES_REGEN!=='undefined'?RES_REGEN:.04):.035)+(pv.mpT||0))));if(pv.regen&&u.hp<u.maxHp)u.hp=Math.min(u.maxHp,u.hp+Math.round(u.maxHp*pv.regen));
  if(u.isP&&G.p.lfx&&G.p.lfx.storm&&Math.random()<G.p.lfx.storm){const fo=bt.foes.filter(f=>f.alive);if(fo.length){const t=pick(fo),r=calcHit(u,t,{pow:.7,tgt:'one'},'thun');if(!r.miss&&r.d){fxAt(t,'thun',1.2);sfx('lightning',.6);await dealRaw(t,r.d,'#ffe24a','Fırtına Çağrısı');if(checkEnd())return}}}
  const act=G.auto||(G.autoAlly&&!u.isP)?autoChoose(u):await chooseAction(u);chk();
  await perform(u,act);
 }else await enemyTurn(u);
 await emit('turnEnd',{src:u});
 endTurn(u);
}
function addBuff(t,k,d){if(k==='focus'){t.fstk=Math.min(3,(t.fstk||0)+1);t.st.focus=Math.max(t.st.focus||0,d);popup(t,'Odak ×'+t.fstk,'#ffe066',18);return}t.st[k]=Math.max(t.st[k]||0,d)}
function endTurn(u){if(u._fu){if(u.isP&&G.p.lfx&&G.p.lfx.focus2&&Math.random()<G.p.lfx.focus2){u._fu=0;popup(u,'Odak korundu','#ffe066',14)}else{delete u.st.focus;u.fstk=0;u._fu=0}}for(const k of Object.keys(u.st)){u.st[k]--;if(u.st[k]<=0)delete u.st[k]}if(!u.st.focus)u.fstk=0}
function setMsg(s,t){const bt=G.bt;if(!bt)return;bt.msg=s;bt.msgT=t||2.2}
/* ---- Hasar ---- */
function calcHit(a,t,spec,el){
 if(t.st.evade&&spec.pow>0&&Math.random()<.6)return{miss:true,evade:true};
 if(t.eva&&Math.random()*100<t.eva&&spec.pow>0)return{miss:true,evade:true};
 if(a.st.blind&&el==='phys'&&spec.pow>0&&Math.random()<.5)return{miss:true};
 const L=Math.max(a.lvl,t.lvl);
 const pv=a.pv||{},A=a.atk*(a.st.atkup?1.35:1)*(a.st.atkdn?.7:1)*(a.atkMul||1),D=t.def*(t.st.defup?1.4:1)*(t.st.defdn?.65:1)*(1-Math.min(.85,(spec.pierce||0)+(pv.pierce||0)+(a.st.pen?.45:0)));
 let mult=1,weak=false,res=false;
 // seviye farkı (WoW gibi): her seviye fark %5 hasar (en fazla ±%35); düşük seviyeli saldıran her seviye için %4 daha sık ıskalar
 {const dl=(a.lvl||1)-(t.lvl||1);mult*=Math.max(LVDIFF.min,Math.min(LVDIFF.max,1+LVDIFF.dmg*dl));if(dl<0&&spec.pow>0&&Math.random()<Math.min(LVDIFF.missCap,-dl*LVDIFF.miss))return{miss:true}}
 if(isBroken(a,'arm'))mult*=.7;
 if(a._cmb)mult*=1+a._cmb;
 if(isBroken(t,'torso'))mult*=1.15;
 if(t.vuln)mult*=1+t.vuln;
 if(t.imm.includes(el))mult=0;else if(t.weak.includes(el)){mult*=1.6;weak=true}else if(t.res.includes(el)){mult*=el==='phys'?.75:.5;res=true}
 if(t.eres&&t.eres[el])mult*=Math.pow(.8,t.eres[el]);
 if(spec.bonus&&t.st[spec.bonus[0]])mult*=spec.bonus[1];
 if(spec.exec&&t.hp/t.maxHp<spec.exec*(1+(pv.exP||0)))mult*=2;
 if(pv.el&&pv.el[el])mult*=1+pv.el[el];if(pv.low&&a.hp<a.maxHp*.35)mult*=1+pv.low;if(pv.first&&G.bt&&G.bt.round<=1)mult*=1+pv.first;if(pv.boss&&t.boss)mult*=1+pv.boss;
 let det=0;if(spec.det&&t.st[spec.det[0]]){det=t.st[spec.det[0]];mult*=1+spec.det[1]*det;delete t.st[spec.det[0]]}
 if(a.st.focus&&a.fstk&&spec.pow>0){mult*=1+.4*a.fstk;a._fu=1}
 if(a.isP&&G.p.lfx){const LX=G.p.lfx;if(LX.first&&!a._fd)mult*=1+LX.first;if(LX.exec&&t.hp/t.maxHp<.25)mult*=1+LX.exec;if(LX.rage)mult*=1+(1-a.hp/a.maxHp)*.5*LX.rage;if(LX.giant&&(t.boss||(t.d&&t.d.fb)))mult*=1+LX.giant}
 if(t.side==='p'&&G.p.lfx&&G.p.lfx.guard)mult*=1-G.p.lfx.guard;if(a.st.aoeup&&spec.tgt==='all')mult*=1.6;
 const crit=Math.random()*100<a.crit+(spec.critB||0)+(a.st.critup?35:0);if(crit)mult*=1.5+(a.critd||50)/100*.2+.1+(a.st.critup?.35:0);
 if(t.guard)mult*=.5;if(t.st.shield)mult*=.6;
 if(t.st.freeze&&el==='fire'){mult*=1.3;delete t.st.freeze}
 mult*=wxMul(el);const RM=spec.pow>0?reactMul(t,el):[1,null];mult*=RM[0];
 const d=mult===0?0:Math.max(1,Math.round(spec.pow*A*dmgFactor(D,L)*mult*rnd(.92,1.08)));
 return{d,weak,res,crit,det:det>0,reac:RM[1]};
}
const unitX=u=>u.x+u.ox,unitY=u=>u.y+u.oy;
const unitH=u=>u.side==='e'?monH(u.d,u.sc*(u.big||1))+(u.d&&u.d.fly?14:0):96;
function popup(u,s,col,size){txt(unitX(u),unitY(u)-unitH(u)-10,s,col,size)}
// gelen hasar kancası: ağaç mekanikleri (borç, karşılık…) burada araya girer; raw → kanca atlanır
let dmgIn=(t,d)=>d;
async function dealRaw(u,d,col,label,raw){
 d=dmgIn(u,d,G.bt&&G.bt.active,raw);u.hp=Math.max(0,u.hp-d);u.flash=.15;popup(u,d,col,22);if(label)setMsg(u.name+': '+label+' ('+d+')',1.4);
 burst(unitX(u),unitY(u)-unitH(u)*.5,col,8,150,.4,3);
 if(u.hp<=0)await killUnit(u);else await wait(420);
 await emit('hurt',{src:G.bt&&G.bt.active,tgt:u,dmg:d});
}
async function healUnit(u,h){h=Math.max(0,Math.min(Math.round(h),u.maxHp-u.hp));if(h>0){u.hp+=h;popup(u,'+'+h,'#7be07b',21);fxAt(u,'heal',.9);sfx('heal',.6)}await wait(360)}
async function killUnit(u){
 if(u.isP&&G.p.lfx&&G.p.lfx.phoenix&&!u._ph){u._ph=1;u.hp=Math.round(u.maxHp*.35);popup(u,'ANKA YÜKSELİŞİ!','#ff9a3a',24);fxAt(u,'fire',1.6);sfx('flame-big');await wait(700);return}
 u.alive=false;u.st={};u.charging=null;if(u.rage)u.mp=0;
 if(u.side==='e'){voiceOf(u,'die');burst(unitX(u),unitY(u)-unitH(u)*.4,'#e8d8b0',26,240,.8,4);tween(u,'alpha',0,600);G.bt.kills.push(u);if(u.boss){shake(14);G.flash=.6}}
 else{voiceOf(u,'die');setAnim(u,'hurt',.5,false)}
 await wait(500);
 await emit('kill',{src:G.bt&&G.bt.active,tgt:u});
}
function applySt(t,spec,src){
 if(!spec.st||!t.alive)return;
 for(const [k,ch,dur] of spec.st){let c=ch*(1+((src&&src.pv&&src.pv.stCh)||0));if(t.boss&&BADST.includes(k))c*=.45;if(Math.random()<c){t.st[k]=Math.max(t.st[k]||0,dur||ST[k].d);popup(t,ST[k].n,ST[k].c,15)}}
}
/* ---- Animasyon yardımcıları ---- */
function setAnim(u,name,dur,loop){u.anim={name,t0:G.t,dur:dur/(G.speed||1),loop}}
function fxAt(u,kind,s,dy){const fam=EFX[kind]||kind;if(!FXS[fam])return;G.bt&&G.bt.fx.push({k:'seq',fam,x:unitX(u),y:unitY(u)-(dy!=null?dy:unitH(u)*.45),t:0,dur:.55/(G.speed||1),s:(s||1)*(u.side==='e'?Math.max(1.4,u.sc*.8):1.6),add:kind!=='dark'&&kind!=='black'})}
function fxXY(fam,x,y,s,dur,add){if(!G.bt||!FXS[fam])return;G.bt.fx.push({k:'seq',fam,x,y,t:0,dur:(dur||.55)/(G.speed||1),s:s||1.6,add})}
function projFx(from,to,kind,dur){const bt=G.bt;if(!bt)return;bt.fx.push({k:'proj',fam:PROJ[kind]||PROJ.holy,x:unitX(from)+(from.side==='p'?40:-40),y:unitY(from)-unitH(from)*.55,tx:unitX(to),ty:unitY(to)-unitH(to)*.5,t:0,dur:(dur||.32)/(G.speed||1),kind,arc:kind==='stone'||kind==='mud'?60:0})}
function targetsOf(u,spec,picked){
 const bt=G.bt,foes=u.side==='p'?bt.foes:bt.heroes,friends=u.side==='p'?bt.heroes:bt.foes,af=foes.filter(f=>f.alive);
 switch(spec.tgt){
  case 'one':{if(picked&&picked.alive)return[picked];if(u.side==='e'){const tn=af.filter(h=>h.st.taunt);if(tn.length)return[pick(tn)]}return[pick(af)]}
  case 'all':return af;
  case 'self':return[u];
  case 'ally':return[picked||u];
  case 'allies':return friends.filter(f=>f.alive);
  case 'dead':return[picked];
 }return[u];
}
/* ---- Eylem ---- */
async function perform(u,act){
 const bt=G.bt;
 if(act.kind==='guard'){u.guard=true;setMsg(u.name+' savunmaya geçti');fxAt(u,'buff',.8);u.mp=Math.min(u.maxMp,u.mp+Math.round(u.maxMp*.1));sfx('mace',.4);await wait(550);return}
 if(act.kind==='flee'){if(bt.boss){setMsg('Bu savaştan kaçılamaz!');await wait(800);return}const ok=Math.random()<.65;setMsg(ok?'Kaçmayı başardın!':'Kaçamadın!');await wait(800);if(ok)bt.flee=true;return}
 if(act.kind==='item'){
  const p=G.p,it=act.item,t=act.target;if(p.pot[it]<=0){setMsg('Eşya kalmadı');return}
  p.pot[it]--;sfx('potion');setAnim(u,'spell',.4,false);
  const pm=1+((G.p.pv&&G.p.pv.pot)||0);if(it==='hp'){setMsg(u.name+': Can İksiri');await healUnit(t,t.maxHp*.45*pm)}
  else if(it==='mp'){const v=Math.round(Math.min(t.maxMp-t.mp,t.maxMp*.5*pm));t.mp+=v;popup(t,'+'+v+' MP','#7ab0ff',19);fxAt(t,'water',.9);setMsg(u.name+': Mana İksiri');await wait(500)}
  else if(it==='cure'){for(const k of BADST)delete t.st[k];popup(t,'Arındı','#fff',16);fxAt(t,'holy',.8);setMsg(u.name+': Panzehir');await wait(500)}
  else if(it==='rev'){if(!t.alive){t.alive=true;t.hp=Math.round(t.maxHp*.5);t.anim=null;popup(t,'Dirildi!','#fff2b0',19);fxAt(t,'beam',1.2);sfx('magic-holy-1')}else{p.pot[it]++;setMsg('Etkisiz')}await wait(600)}
  else if(it==='elixir'){for(const h of bt.heroes){if(!h.alive){h.alive=true;h.anim=null}h.hp=h.maxHp;h.mp=h.maxMp;fxAt(h,'beam',1.1)}sfx('magic-holy-1');setMsg('Kutsal Su: takım tamamen yenilendi!');await wait(800)}
  return}
 let spec,label;
 if(act.kind!=='skill')u.chain=0;
 if(act.kind==='attack'){spec={pow:1,el:u.attEl||'phys',tgt:'one',basic:1,hits:u.pv&&Math.random()<(u.pv.dbl||0)?2:1};label=null}
 else if(act.kind==='skill'){spec=act.skill;label=spec.n;cdUse(u,spec);u.mp-=Math.round((spec.cost||0)*(u.isP&&G.p.lfx&&G.p.lfx.mana?1-G.p.lfx.mana:1))}
 else if(act.kind==='summon'){const S2=SUMMON[act.summon];spec={n:S2.n,summon:act.summon,pow:S2.pow||0,el:S2.el,tgt:S2.heal?'allies':'all',st:S2.st,healAll:S2.heal,heal2:S2.heal2,col:S2.c};label=S2.n;u.mp-=30;bt.summonUsed=true}
 else if(act.kind==='enemy'){spec=act.spec;label=spec.n;if(spec&&spec.fx===undefined&&typeof skRule==='function'){const R=skRule(spec);spec.fx=R?R.fx:0}}
 if(spec&&spec.do){const bt=G.bt,foes=(u.side==='p'?bt.foes:bt.heroes).filter(f=>f.alive);
  const mine=(u.side==='p'?bt.heroes:bt.foes),low=()=>mine.filter(h=>h.alive).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0];
  const tg=spec.tgt==='self'?[u]:spec.tgt==='all'?foes:spec.tgt==='allies'?mine.filter(h=>h.alive):spec.tgt==='ally'?[act.target&&act.target.alive&&act.target.side===u.side?act.target:low()].filter(Boolean):spec.tgt==='dead'?[act.target||mine.find(h=>!h.alive)].filter(Boolean):[reachable(u,act.target&&act.target.alive?act.target:foes[0],spec)].filter(Boolean);
  bt.banner={s:spec.n,t:1.1,col:EL[spec.el]?EL[spec.el].c:'#3ff0c8'};setMsg(u.name+': '+spec.n+'!',2);
  await playSkill(u,spec,tg,()=>runRecipe(u,spec,tg,{labeled:1,picked:act.target}))}
 else await doSpec(u,spec,label,act.target||act.targets);
 if(u.isP&&G.p.lfx){const LX=G.p.lfx;u._fd=1;const any=()=>G.bt&&G.bt.foes.some(f=>f.alive);
  if(act.kind==='skill'&&spec.pow>0){if(LX.twin&&spec.tgt==='all'&&any()){popup(u,'İKİZ FIRTINA','#9cf0c4',20);await doSpec(u,Object.assign({},spec,{pow:spec.pow*LX.twin,st:null,buff:null,n:null}),null)}
   if(LX.echo&&Math.random()<LX.echo&&any()){popup(u,'YANKI!','#c8a0ff',22);await doSpec(u,Object.assign({},spec,{buff:null}),spec.n+' (Yankı)',act.target&&act.target.alive?act.target:null)}}}
}
const PARTY={hp:.7,atk:.6};
const PACK={2:[.66,.88],3:[.5,.76],4:[.42,.7]};
const LVDIFF={dmg:.05,min:.65,max:1.35,miss:.04,missCap:.25};
// Öfke kazanımı: düz vuruş, yetenek vuruşu, hasar alma
const RAGE_GAIN={basic:12,skill:3,hurt:8};
async function doSpec(u,spec,label,picked){
 const bt=G.bt,dir=u.side==='p'?1:-1;
 if(label&&!spec.basic){setMsg(u.name+': '+label+'!',2);bt.banner={s:label,t:1.1,col:spec.col||(EL[spec.el]?EL[spec.el].c:'#fff')}}
 if(spec.call){setAnim(u,'spell',.6,false);await wait(400);const n=spec.cnt||1;for(let i=0;i<n;i++){if(bt.foes.filter(f=>f.alive).length>=5)break;const t=pick(spec.call),nf=newFoe(t,Math.max(1,u.lvl-2),false,true);if(u.side==='e'&&!u.boss&&!(u.d&&u.d.fb)){nf.atk=Math.round(nf.atk*.6);nf.maxHp=nf.hp=Math.round(nf.maxHp*.55)}
   const sp=FOESLOTS.find(s=>!bt.foes.some(f=>f.alive&&Math.hypot(f.x-s[0],f.y-s[1])<(f.boss||f.wb||(f.d&&f.d.wb)?190:70)))||[740,560];placeUnit(nf,sp[0],sp[1]);nf.alpha=0;bt.foes.push(nf);bt.all.push(nf);tween(nf,'alpha',1,400);fxXY(EFX.dark,sp[0],sp[1]-40,1.8);sfx('magic-dark');bt.order.push(nf);
   const k=G.p.bes[t]||(G.p.bes[t]={k:0,sc:0});k.seen=1}await wait(600);return}
 if(spec.heal&&spec.tgt==='self'&&!spec.pow&&u.side==='e'){fxAt(u,'heal');await healUnit(u,u.maxHp*spec.heal);return}
 if(spec.charge&&!u.fireNow){u.charging=spec;setMsg(u.name+' güç topluyor! Savunmaya geç!',2.6);popup(u,'!!','#ff5a4a',30);sfx('rumble');fxAt(u,'black',1.4);await wait(900);return}
 u.fireNow=false;
 const tg=targetsOf(u,spec,picked).filter(Boolean);if(!tg.length)return;
 const friendly=(spec.heal||spec.buff||spec.cure||spec.revive||spec.healAll||spec.scan)&&!spec.pow;
 const style=u.side==='p'?u.style:(spec.proj||spec.el!=='phys'&&spec.el?'cast':'melee');
 const el0=spec.el==='rand'?null:(spec.el||'phys');
 const cx=tg.reduce((s,t)=>s+unitX(t),0)/tg.length,cy=tg.reduce((s,t)=>s+unitY(t),0)/tg.length;
 // ---- hazırlık animasyonu ----
 let melee=false;
 if(u._chor){melee=true}
 else if(label&&!spec.basic&&!friendly&&u.side==='p'){bt.fx.push({k:'aura',u,col:EL[el0]?EL[el0].c:'#ffffff',t:0,dur:.75/(G.speed||1)});sfx('magic-faeriefire',.35)}
 if(u._chor){}
 else if(spec.summon){await summonSeq(spec)}
 else if(friendly){if(u.side==='p')setAnim(u,'spell',.55,false);else u.atkA={t0:G.t};fxAt(u,'mage',1.1);sfx('magic-faeriefire',.5);await wait(450)}
 else if(style==='melee'||style==='thrust'){
  melee=true;
  if(u.side==='p'){setAnim(u,'walk',.35,true);await tween(u,'ox',(cx-u.x)-dir*(tg.length>1?40:(style==='thrust'?120:95)),260);setAnim(u,style==='thrust'?'thrust':'slash',.38,false);await wait(150)}
  else{await tween(u,'ox',(cx-u.x)-dir*120,220);u.atkA={t0:G.t}}
 }else if(style==='shoot'&&u.side==='p'){setAnim(u,'shoot',.55,false);await wait(380);sfx('bow',.7);for(const t of tg.slice(0,5))projFx(u,t,el0&&el0!=='phys'?(el0==='fire'?'firearrow':el0):'arrow',.25);await wait(230)}
 else{ // büyü / menzilli düşman
  if(u.side==='p'){setAnim(u,'spell',.55,false);fxAt(u,'mage',1.2,unitH(u)*.9)}else u.atkA={t0:G.t};
  await wait(330);
  const pk=spec.proj||(el0&&el0!=='phys'?el0:null);
  if(pk&&pk!=='breath'){sfx(ELSFX[el0]||'magic-missile-1',.7);for(const t of tg.slice(0,5))projFx(u,t,pk,.3);await wait(290)}
  else if(pk==='breath'){sfx('flame-big');for(const t of tg)bt.fx.push({k:'seq',fam:'projectiles/fire-breath',x:(unitX(u)+unitX(t))/2,y:unitY(t)-60,t:0,dur:.5,s:2.2,add:1,flip:u.side==='e'});await wait(400)}
 }
 // ---- vuruşlar ----
 const hits=spec.hits||1;
 for(let h=0;h<hits;h++){
  chk();
  let hit=tg.filter(t=>t.alive||spec.revive);
  if(spec.rand)hit=[pick((u.side==='p'?bt.foes:bt.heroes).filter(f=>f.alive))].filter(Boolean);
  if(!hit.length&&!spec.revive)break;
  const el=spec.el==='rand'?pick(['fire','ice','thun','earth','wind']):(spec.el||'phys');
  if(spec.rand||hits>1){if(u.side==='p'&&!melee){for(const t of hit)projFx(u,t,u.style==='shoot'?'arrow':el,.2);await wait(160)}else if(melee&&u.side==='p'){setAnim(u,u.style==='thrust'?'thrust':'slash',.3,false);await wait(120)}}
  for(const t of hit){
   if(!t.alive&&!spec.revive&&!spec.healAll)continue;
   if(spec.scan){const k=G.p.bes[t.type]||(G.p.bes[t.type]={k:0,sc:0});k.sc=1;t.scanned=1;popup(t,'Analiz!','#9ad0ff',17);fxAt(t,'wind',.9);sfx('magic-faeriefire');setMsg(t.name+' — Zayıf: '+(t.weak.map(w=>EL[w].n).join(', ')||'yok')+' | Dirençli: '+(t.res.map(w=>EL[w].n).join(', ')||'yok'),3.6);continue}
   if(spec.revive){if(!t.alive){t.alive=true;t.hp=Math.round(t.maxHp*spec.revive);t.anim=null;popup(t,'Dirildi!','#fff2b0',19);fxAt(t,'beam',1.3);sfx('magic-holy-1')}continue}
   if(spec.healAll){if(!t.alive){t.alive=true;t.anim=null}t.hp=t.maxHp;t.mp=Math.max(t.mp,Math.round(t.maxMp*.5));for(const k of BADST)delete t.st[k];popup(t,'Tam İyileşme','#fff2b0',17);fxAt(t,'beam',1.2);continue}
   if(spec.heal&&!spec.pow){const hv=spec.heal*(u.atk*.95+u.lvl*4)*rnd(.95,1.05)*(1+((u.pv&&u.pv.heal)||0));await healUnit(t,hv);if(spec.cure)for(const k of BADST)delete t.st[k];if(spec.buff)for(const [k,d] of spec.buff)addBuff(t,k,d);continue}
   if(spec.cure)for(const k of BADST)delete t.st[k];
   if(spec.mpgain&&!spec.pow){const v=Math.round(t.maxMp*spec.mpgain);t.mp=Math.min(t.maxMp,t.mp+v);popup(t,'+'+v+' '+(t.res_n||'MP'),'#7ab0ff',17);fxAt(t,'water',.9);if(!spec.buff)continue}
   if(spec.buff&&!spec.pow){for(const [k,d] of spec.buff)addBuff(t,k,d);if(spec.fx&&FXS[spec.fx])fxXY(spec.fx,unitX(t),unitY(t)-unitH(t)*.45,1.5,.7,1);else fxAt(t,'buff',.9);popup(t,spec.buff.map(b=>ST[b[0]].n).join(' '),'#ffd27a',15);sfx('magic-holy-1',.4);continue}
   if(spec.pow>0){
    const r=calcHit(u,t,spec,el);
    if(r.miss){popup(t,r.evade?'Kaçındı':'Iskaladı','#ddd',17);sfx('miss-1',.6);if(t.side==='p'&&t.ch){t.ox=-20;tween(t,'ox',0,200)}continue}
    if(r.d===0){popup(t,'Bağışık','#aaa',16);continue}
    if(t.shd>0)r.d=mechAbsorb(t,r.d);
    r.d=dmgIn(t,r.d,u);t.hp=Math.max(0,t.hp-r.d);t.flash=.2;if(t.st.sleep)delete t.st.sleep;
    const col=r.weak?'#ffe24a':r.res?'#9aa0a8':r.crit?'#ff9a3a':'#fff';
    popup(t,(r.crit?'KRİTİK ':'')+fmtN(r.d)+(r.weak?' ZAYIF!':r.res?' (direnç)':''),col,r.weak||r.crit?28:21);
    if(u._chor&&u._chor.hit){u._chor.hit(u,t,r,spec,el)}else{
    if(label&&!spec.basic){bt.fx.push({k:'el',el,x:unitX(t),y:unitY(t),h:unitH(t),t:0,dur:.65/(G.speed||1),seed:Math.floor(Math.random()*997)});if(melee)bt.fx.push({k:'arc',x:unitX(t),y:unitY(t),h:unitH(t),dir:dir,col:EL[el]?EL[el].c:'#fff',t:0,dur:.35/(G.speed||1)});shake(4)}
    else if(melee&&u.side==='p')bt.fx.push({k:'arc',x:unitX(t),y:unitY(t),h:unitH(t),dir:dir,col:'#ffffff',t:0,dur:.25/(G.speed||1)});
    const efam=EFX[el];if(spec.fx&&typeof spec.fx==='string'&&FXS[spec.fx])fxXY(spec.fx,unitX(t),unitY(t)-unitH(t)*.45,(spec.fxs||1)*(t.side==='e'?Math.max(1.4,(t.sc||1)*.8):1.6),.6,spec.fxadd!==0);else if(el!=='phys'&&efam)fxAt(t,el,1);else{fxXY(EFX.whiteimp,unitX(t),unitY(t)-unitH(t)*.5,1.3,.35,1);burst(unitX(t),unitY(t)-unitH(t)*.5,'#fff2d0',r.crit?14:7,200,.35,3)}
    }
    if(u.side==='p'&&u.rar>=3&&melee)burst(unitX(t),unitY(t)-unitH(t)*.5,RAR[u.rar].c,14,220,.5,3);
    hitSound(u,t,el,spec,r);
    if(r.weak||r.crit)shake(r.weak?8:5);
    if(t.side==='p'){setAnim(t,'hurt',.25,false);setTimeout(()=>{if(t.alive&&t.anim&&t.anim.name==='hurt')t.anim=null},260/(G.speed||1))}
    else{t.kb=dir*16;tween(t,'kb',0,220)}
    if(u.life&&u.side==='p')u.hp=Math.min(u.maxHp,u.hp+Math.round(r.d*u.life/100));
    if(u.rage)u.mp=Math.min(u.maxMp,u.mp+(spec.basic?RAGE_GAIN.basic:RAGE_GAIN.skill));else if(u.isP&&spec.basic&&typeof RES_HIT!=='undefined')u.mp=Math.min(u.maxMp,u.mp+Math.round(u.maxMp*RES_HIT));if(t.rage)t.mp=Math.min(t.maxMp,t.mp+RAGE_GAIN.hurt);
    if(spec.drain){const dv=Math.round(r.d*.4);u.hp=Math.min(u.maxHp,u.hp+dv);popup(u,'+'+dv,'#7be07b',15)}
    if(spec.steal&&t.side==='p'){const g=Math.min(G.p.gold,Math.round(5+u.lvl*2));if(g>0){G.p.gold-=g;popup(t,'-'+g+' altın','#f1cf62',15)}}
    if(spec.buff)for(const [k,d] of spec.buff)addBuff(u,k,d);
    if(r.det)popup(t,'PATLAMA!','#ff9a3a',22);
    if(u.aff&&u.alive&&t.alive&&t.hp>0){if(u.aff.includes('vamp')){const dv=Math.round(r.d*.3);u.hp=Math.min(u.maxHp,u.hp+dv);popup(u,'+'+dv,'#e04848',15)}
     if(u.aff.includes('fire')&&Math.random()<.3)applySt(t,{st:[['burn',1,3]]},u);if(u.aff.includes('ice')&&Math.random()<.14)applySt(t,{st:[['freeze',1,1]]},u);if(u.aff.includes('venom')&&Math.random()<.3)applySt(t,{st:[['poison',1,3]]},u)}
    if(t.aff&&t.aff.includes('thorn')&&u.side==='p'&&u.alive&&melee){const td=Math.max(1,Math.round(r.d*.12));u.hp=Math.max(1,u.hp-td);popup(u,'-'+td+' diken','#c0ff8a',15)}
    if(t.side==='p'&&t.alive&&t.pv&&u.alive){if(t.pv.thorns){const td=Math.max(1,Math.round(r.d*t.pv.thorns));u.hp=Math.max(0,u.hp-td);popup(u,'-'+td+' diken','#c0ff8a',15);if(u.hp<=0)await killUnit(u)}
     if(t.pv.ctr&&u.alive&&t.hp>0&&Math.random()<t.pv.ctr){const cr=calcHit(t,u,{pow:.8},t.attEl||'phys');if(!cr.miss&&cr.d){u.hp=Math.max(0,u.hp-cr.d);u.flash=.2;popup(u,'KARŞI '+fmtN(cr.d),'#ffd27a',19);if(u.hp<=0)await killUnit(u)}}}
    await mechAfterHit(u,t,r,el);
    if(r.reac){await reactAfter(u,t,r,r.reac);if(u.side==='p')dailyAdd('reac',1)}
    if(u.isP&&G.p.lfx){const LX=G.p.lfx;if(LX.vamp&&r.d>0){u.hp=Math.min(u.maxHp,u.hp+Math.round(r.d*LX.vamp))}if(LX.poison&&t.hp>0&&Math.random()<LX.poison)applySt(t,{st:[['poison',1,3]]},u);if(LX.spread&&t.hp>0&&Math.random()<LX.spread)applySt(t,{st:[['burn',1,3]]},u);
     if(LX.spread&&t.hp<=0&&t.st.burn){for(const o of bt.foes)if(o.alive&&o!==t){o.st.burn=Math.max(o.st.burn||0,3);popup(o,'Yanma','#ff7a3a',14)}}
     if(LX.chain&&r.crit){const o=bt.foes.filter(f=>f.alive&&f!==t&&f.hp>0);if(o.length){const t2=pick(o);fxAt(t2,'thun',1);await dealRaw(t2,Math.max(1,Math.round(r.d*LX.chain)),'#ffe24a','Zincir Şimşek')}}}
    if(t.isP&&G.p.lfx&&G.p.lfx.frost&&u.alive&&Math.random()<G.p.lfx.frost)applySt(u,{st:[['freeze',1,1]]},t);
    if(t.hp<=0){await killUnit(t);if(u.side==='p'&&u.pv&&u.pv.kill){const hv=Math.round(u.maxHp*u.pv.kill);u.hp=Math.min(u.maxHp,u.hp+hv);popup(u,'+'+hv,'#7be07b',15)}}else applySt(t,spec,u);
    {const hc={src:u,tgt:t,dmg:r.d,el,crit:r.crit,region:spec.region?pickRegion(t,spec.region):(regionsOf(t).length?pick(regionsOf(t)):null),spec};await emit('hit',hc);if(r.crit)await emit('crit',hc);await emit('hurt',hc)}
    if(hit.length>1)await wait(70);
   }
  }
  if(spec.heal2&&h===hits-1){for(const hh of bt.heroes.filter(x=>x.alive)){hh.hp=Math.min(hh.maxHp,hh.hp+Math.round(hh.maxHp*spec.heal2));fxAt(hh,'heal',1)}}
  await mechPhases();
  for(const f of bt.foes)if(f.alive&&f.d.phase&&!f.phased&&f.hp/f.maxHp<=f.d.phase.at){f.phased=true;f.atkMul=f.d.phase.atk;f.spd+=f.d.phase.spd||0;bt.banner={s:'FAZ 2',t:1.5,col:'#ff5a4a',sub:f.d.n};setMsg(f.d.phase.msg,3);f.flash=.6;shake(10);sfx('hiss-big');fxAt(f,'black',2);await wait(1100)}
  if(hits>1)await wait(130);
 }
 if(u._chor)return;
 await wait(260);
 if(melee){if(u.side==='p'){setAnim(u,'walk',.3,true);await tween(u,'ox',0,240)}else await tween(u,'ox',0,200)}else if(u.side==='e')u.atkA=null;
 u.anim=null;u.atkA=null;
}
// ---- vuruşlar ----
async function summonSeq(spec){
 const bt=G.bt,S2=SUMMON[spec.summon],mon=typeof S2.mon==='object'?S2.mon:(EN[S2.mon]||{b:'ghost'});await monPre(mon);bt.summon={key:spec.summon,mon,t:0,col:S2.c};
 bt.fx.push({k:'flash',t:0,dur:.6,col:S2.c});sfx('magic-holy-1');shake(6);
 await tween(bt.summon,'t',1,900);await wait(200);
 setTimeout(()=>{if(G.bt)G.bt.summon=null},900/(G.speed||1));
}
/* ---- Düşman zekâsı ---- */
/* ---- Düşman niyeti: bir sonraki hamle önceden seçilir ve ekranda görünür ---- */
const INTN={attack:'Saldırı',skill:'Yetenek',guard:'Savunma',heal:'İyileşme',charge:'Güç topluyor',summon:'Çağırma'};
function intentKind(s){return !s||!s.n?'attack':s.call?'summon':s.charge?'charge':s.heal&&!s.pow?'heal':s.buff&&!s.pow?'guard':'skill'}
function planIntent(u){
 const bt=G.bt,d=u.d;if(!bt||!u.alive)return;
 // başı kırık düşman yalnızca temel saldırı yapabilir
 if(isBroken(u,'head')){u.intent={kind:'attack',spec:{pow:1}};return}
 const alive=bt.foes.filter(f=>f.alive).length;
 const pool=d.a.filter(s=>{if(s.call)return alive<5&&bt.foes.filter(f=>f.alive&&f.added).length<(s.max||2)&&(u.used[s.n]||0)<4;if(s.heal&&s.tgt==='self')return u.hp/u.maxHp<.6&&(u.used[s.n]||0)<(s.max||9);if(s.buff&&s.tgt==='self')return !u.st[s.buff[0][0]];return true});
 const tot=pool.reduce((a,s)=>a+(s.w||1),0);let x=Math.random()*tot,spec=pool[0];for(const s of pool){x-=(s.w||1);if(x<=0){spec=s;break}}
 u.intent={kind:intentKind(spec),spec};
}
async function enemyTurn(u){
 const bt=G.bt;let spec;
 if(u.charging){spec=u.charging;u.charging=null;u.fireNow=true}
 else if(await mechTurn(u)){planIntent(u);return}
 else{
  if(!u.intent)planIntent(u);
  spec=u.intent.spec;
  if(isBroken(u,'head')&&spec.n)spec={pow:1};
  if(spec.n)u.used[spec.n]=(u.used[spec.n]||0)+1;
 }
 u.intent=null;
 const s2=Object.assign({el:'phys'},spec,{pow:spec.pow!=null?spec.pow:1,basic:!spec.n});
 if(spec.buff&&spec.tgt==='self'&&!spec.pow){for(const [k,dd] of spec.buff)addBuff(u,k,dd);fxAt(u,'buff');setMsg(u.name+': '+spec.n);await wait(600);planIntent(u);return}
 let tg=null;const heroes=bt.heroes.filter(h=>h.alive);
 if(s2.tgt==='one'&&heroes.length){const tn=heroes.filter(h=>h.st.taunt);tg=tn.length?pick(tn):(Math.random()<.35?heroes.slice().sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0]:pick(heroes))}
 await doSpec(u,s2,spec.n,tg);
 planIntent(u);
}
/* ---- Ön ve arka sıra: yakın dövüş, ön sıra ayaktayken arka sıraya ulaşamaz ---- */
function assignRows(foes){const L=foes.filter(f=>f.alive).slice().sort((a,b)=>a.x-b.x),nf=Math.ceil(L.length/2);L.forEach((f,i)=>{f.row=f.boss||i<nf?'front':'back'})}
function reachable(u,t,spec){if(!spec||!spec.melee||!t||t.row!=='back')return t;const fr=(u.side==='p'?G.bt.foes:G.bt.heroes).filter(f=>f.alive&&f.row!=='back');return fr.length?fr[0]:t}
/* ---- Oyuncu seçimi ---- */
function chooseAction(u){return new Promise(res=>{G.bt.pending={u,res};showMenu('main')})}
function autoChoose(u){
 const bt=G.bt,foes=bt.foes.filter(f=>f.alive),heroes=bt.heroes.filter(h=>h.alive),p=G.p;
 const hurt=heroes.slice().sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0];
 const avail=u.skills.filter(s=>(s.cost||0)<=u.mp&&!s.scan&&!cdLeft(u,s));
 const dead=bt.heroes.find(h=>!h.alive);
 const rev=avail.find(s=>s.revive);if(rev&&dead)return{kind:'skill',skill:rev,target:dead};
 const lows=heroes.filter(h=>h.hp/h.maxHp<.6);
 const healAll=avail.find(s=>s.heal&&s.tgt==='allies');if(healAll&&lows.length>=2)return{kind:'skill',skill:healAll};
 const heal=avail.find(s=>s.heal&&(s.tgt==='ally'||s.tgt==='allies'));
 if(heal&&hurt&&hurt.hp/hurt.maxHp<(u.isP?.5:.55))return{kind:'skill',skill:heal,target:hurt};
 if(u.isP&&dead&&p.pot.rev>0)return{kind:'item',item:'rev',target:dead};
 if(u.isP&&hurt&&hurt.hp/hurt.maxHp<.3&&p.pot.hp>0)return{kind:'item',item:'hp',target:hurt};
 if(bt.foes.some(f=>f.alive&&f.charging)&&Math.random()<.5&&!avail.some(s=>s.buff&&s.buff.some(b=>b[0]==='shield')))return{kind:'guard'};
 const sh=avail.find(s=>s.buff&&s.tgt==='allies'&&s.buff.some(b=>b[0]==='shield'||b[0]==='defup'));if(sh&&bt.foes.some(f=>f.alive&&f.charging))return{kind:'skill',skill:sh};
 const atks=avail.filter(s=>s.pow>0);
 if(atks.length&&Math.random()<.8){
  // zayıflığı hedefleyen en iyi yetenek
  let best=null,bs=-1;for(const s of atks){for(const f of (s.tgt==='all'?[foes[0]]:foes)){let sc=s.pow*(s.hits||1)*(s.tgt==='all'?foes.length*.8:1);if(f.weak.includes(s.el))sc*=1.6;if(f.res.includes(s.el))sc*=.5;sc*=rnd(.8,1.2);if(sc>bs){bs=sc;best={s,f}}}}
  if(best)return{kind:'skill',skill:best.s,target:best.s.tgt==='one'?best.f:null};
 }
 const buffs=avail.filter(s=>s.buff&&!s.pow&&!s.heal&&s.tgt!=='dead');if(buffs.length&&Math.random()<.2){const b=pick(buffs);if(!u.st[b.buff[0][0]])return{kind:'skill',skill:b}}
 return{kind:'attack',target:foes.slice().sort((a,b)=>a.hp-b.hp)[0]};
}
function done(act){const bt=G.bt;if(!bt||!bt.pending)return;const r=bt.pending.res;bt.pending=null;bt.targeting=null;hideMenu();r(act)}
function askTarget(kind,hint,cb){const bt=G.bt;bt.targeting={kind,cb};G.menuMode='target';$('btHint').textContent=hint;$('btHint').hidden=false;$('btCmd').hidden=true;
 const L=bt.all.filter(validTarget),T=$('btTgt');if(!L.length){clearTarget();setMsg('Geçerli hedef yok');showMenu('main');return}
 T.innerHTML=L.map((u,i)=>'<button class="btn sm" data-ti="'+i+'">'+esc(u.name)+(u.lvl?' · Sv '+u.lvl:'')+'<i style="width:'+Math.round(Math.max(0,u.hp)/u.maxHp*100)+'%"></i></button>').join('')+'<button class="btn sm ghost" data-ti="x">Geri</button>';
 T.hidden=false;T.onclick=e=>{const el=e.target.closest('[data-ti]');if(!el)return;e.stopPropagation();if(el.dataset.ti==='x'){clearTarget();showMenu('main');return}const u=L[+el.dataset.ti];if(u)pickTarget(u)};
 T.onmouseover=e=>{const el=e.target.closest('[data-ti]');bt.hover=el&&el.dataset.ti!=='x'?L[+el.dataset.ti]:null}}
function clearTarget(){const bt=G.bt;if(bt)bt.targeting=null;$('btHint').hidden=true;const T=$('btTgt');if(T){T.hidden=true;T.innerHTML=''}}
function unitAt(x,y){const bt=G.bt;let best=null,bd=1e9;const tg=bt.targeting;
 for(const u of bt.all){if(u.alpha<.1&&!u.alive)continue;if(tg&&!validTarget(u))continue;
  const h=unitH(u),w=Math.max(70,u.side==='e'?monW(u.d,u.sc*(u.big||1)):60),X=unitX(u),Y=unitY(u);
  // isim etiketi + can çubuğu + gövde + gölge: tıklanabilir dikdörtgen
  const inR=x>X-w/2-14&&x<X+w/2+14&&y>Y-h-58&&y<Y+22,d=Math.hypot(X-x,(Y-h*.5)-y);
  if((inR||d<Math.max(60,h*.65))&&d<bd){bd=d;best=u}}
 return best}
function validTarget(u){const t=G.bt.targeting;if(!t||!u)return false;if(t.kind==='foe')return u.side==='e'&&u.alive;if(t.kind==='hero')return u.side==='p'&&u.alive;if(t.kind==='dead')return u.side==='p'&&!u.alive;return false}
function pickTarget(u){const t=G.bt.targeting;if(!validTarget(u))return;const cb=t.cb;clearTarget();blip(700);cb(u)}
/* ---- Bitiş ---- */
async function finish(r){
 const bt=G.bt;await wait(300);
 for(const h of bt.heroes){const ref=h.ref;ref.hp=h.alive?h.hp:(h.isP?0:Math.max(1,Math.round(h.maxHp*.15)));if(h.rage)ref.rage=h.alive?Math.round(h.mp):0;else ref.mp=h.mp}
 G.rageIdle=0;
 G.lastRound=bt.round;
 await endBattle(r);
}
async function endBattle(r){
 const bt=G.bt,p=G.p;if(!bt)return;hideMenu();clearTarget();
 if(r==='error'){G.bt=null;G.scene='play';setBattleUI(false);music(G.Z.music);return}
 p.battles++;
 if(r==='win'){
  let xp=0,gold=0;const drops=[],seen={},mats={};
  for(const f of bt.kills){
   xp+=Math.round(xpFor(f.d,f.lvl,f.elite,p.lvl)*(f.added?.35:1)*(isNight()&&!G.rift?1.25:1)*(G.rift?RIFT_XP[G.rift.kind]:1));
   if(!f.added){dailyAdd('kill',1);if(f.elite)dailyAdd('elite',1);if(isNight())dailyAdd('night',1);if(f.map&&f.map.inv){if(f.map.inv===2)setTimeout(invWin,300);else invKill()}}
   gold+=Math.round(goldFor(f.d,f.lvl,f.elite)*(f.added?.3:1)*(1+(p.goldB||0)/100)*(G.rift?RIFT_GOLD[G.rift.kind]:1));
   if(!G.rift||Math.random()<.2)for(const it of rollDrops(f))drops.push(it);
   const k=p.bes[f.type]||(p.bes[f.type]={k:0,sc:0});k.k++;p.kills++;
   // malzeme
   const mt=f.d.mat;if(mt&&!f.added&&Math.random()<mt[1]*(f.elite?1.6:1)){addMat(mt[0],1);mats[mt[0]]=(mats[mt[0]]||0)+1;
    for(const id in p.q){const q=QS[id];if(q.kind==='col'&&q.mat===mt[0])seen[id]=1}syncCol();
    }
   try{const mk=typeof meatFor==='function'&&meatFor(f);if(mk&&!f.added&&Math.random()<(f.boss||f.d.fb?1:f.elite?.6:.35)){addMat(mk,1);mats[mk]=(mats[mk]||0)+1}}catch(e){}
   if(!f.added&&Math.random()<(f.boss?1:f.d.rare?.6:f.elite?.25:.05)){const n=f.boss?ri(2,4):1;addMat('Güçlendirme Taşı',n);mats['Güçlendirme Taşı']=(mats['Güçlendirme Taşı']||0)+n}
   if(!f.added)for(const id in p.q){const q=QS[id],st=p.q[id];if((q.kind||'kill')==='kill'&&st.n<q.n&&q.en.includes(f.type)){st.n++;seen[id]=1}}
   if(f.aff&&!f.added&&!G.rift&&Math.random()<.18*f.aff.length){const it=genItem(f.lvl,rollW([0,40,45,13,2,0]),undefined,p.cls,{anyCls:1});drops.push(it)}
   if(f.d.fb&&!f.added){p.fbK=p.fbK||{};if(!p.fbK[f.type]){p.fbK[f.type]=1;gGrant(1,'saha bossu ilk zafer');banner('☠ '+f.d.n.split(',')[0]+' düştü!','Saha bossu yenildi')}addMat('Güçlendirme Taşı',ri(2,4))}
   if(f.d.evt&&!f.added){addMat('Güçlendirme Taşı',ri(3,6));if(Math.random()<.35)gGrant(1,'hazine goblini');if(Math.random()<.4)addMat('Şans Tozu',1)}
   if(f.d.rare&&!f.added){gGrant(ri(1,2),'nadir yaratık');const ri2=genItem(Math.max(f.lvl,p.lvl)+2,rollW([0,0,0,60,35,5]),undefined,p.cls);drops.push(ri2);addMat('Güçlendirme Taşı',ri(3,5));addMat('Şans Tozu',1);const rg=Math.round(goldFor(f.d,f.lvl,false)*8);gold+=rg;banner('★ '+f.d.n.split(',')[0]+' avlandı!','Nadir ganimet: '+ri2.name)}if(f.aff&&!f.added&&Math.random()<.025)gGrant(1,'elit');
   if(!f.added){const gc=f.boss?1:f.d.fb?.6:f.d.rare?.45:f.d.evt?.8:f.elite?.12:.012;if(Math.random()<gc){const gn=dropGem(f.d.rare||f.d.evt||f.d.mimic?evLv(f.lvl):f.lvl);mats[gn]=(mats[gn]||0)+1}}
   if(f.d.rare)p.rareK[f.type]=(p.rareK[f.type]||0)+1;
   if(p.bounty&&p.bounty.zi===G.zi&&!f.added)for(const bb of p.bounty.list){if(bb.done)continue;if((bb.kind==='kill'&&bb.en.includes(f.type))||(bb.kind==='elite'&&f.elite)||(bb.kind==='rare'&&f.d.rare))bb.prog++}
   if(f.d.wb){if(!p.wbK[f.type])gGrant(5,'dünya bossu');p.wbK[f.type]=1}
   if(f.boss){if(!p.bossK[G.zi])gGrant(G.zi<3?1:3,'ilk boss zaferi');else if(Math.random()<.08)gGrant(1,'boss');p.bossK[G.zi]=(p.bossK[G.zi]||0)+1}
  }
  const pots=[];if(Math.random()<.22+(bt.boss?.6:0)){const k=pick(['hp','hp','mp','cure','rev']);p.pot[k]++;pots.push(POTN[k])}
  p.gold+=gold;const lv0=p.lvl;const rb=typeof restedBonus==='function'?restedBonus(xp):0;if(rb)feed('Dinlenmiş: +'+fmtN(rb)+' TP');const ups=addXp(xp+rb);
  for(const it of drops)giveItem(it);
  for(const g of bt.foes){const m=g.map;if(m){m.dead=true;G.enemies=G.enemies.filter(x=>x!==m);if(!m.d.mimic&&!m.d.wb&&!m.duel&&!m.d.rare&&!m.amb&&!m.ritual&&!m.carAmb)G.resp.push({type:m.type,x:m.hx,y:m.hy,lvl:m.lvl,t:m.boss?180:m.d.fb?rnd(480,720):m.d.rare?rnd(420,600):rnd(40,70),rare:m.d.rare,pat:m.pat,pox:m.pox,poy:m.poy,patI:m.patI})}}
  p.safeT=1.5;
  const wear=[];{const eqs=SLOTS.map(s=>p.eq[s]).filter(Boolean);if(p.eq.weapon)p.eq.weapon.dur=Math.max(0,p.eq.weapon.dur-1);const a=pick(eqs.filter(x=>x.slot!=='weapon'));if(a)a.dur=Math.max(0,a.dur-1);if(bt.boss)for(const x of eqs)x.dur=Math.max(0,x.dur-1);for(const x of eqs)if(x.dur<=x.mdur*.15)wear.push(x.name)}
  recalc(p);checkAch();
  if(bt.mapE&&bt.mapE.rift)G.riftWon=1;
  showVictory({xp,gold,drops,pots,lv0,lv:p.lvl,seen,mats,wear:wear.length?wear:null});music('victory',false);
  renderTracker();saveGame();
 }else if(r==='lose'){for(const s of SLOTS){const x=p.eq[s];if(x)x.dur=Math.max(0,x.dur-Math.ceil(x.mdur*.1))}recalc(p);$('pDead').classList.add('open');music('defeat',false)}
 else if(r==='flee'){if(G.rift)riftEnd(false);for(const g of bt.foes)if(g.map)g.map.cool=5;p.safeT=3;toast('Kaçtın!');closeBattle()}
}
function closeBattle(){const p=G.p;const rw=G.riftWon;G.riftWon=0;G.bt=null;G.scene='play';setBattleUI(false);$('pVic').classList.remove('open');G.mouse.down=false;G.mouse.hold=false;recalc(p);refreshPlayerSprite();renderTracker();music(G.Z.music);if(G.won&&!G.wonShown){G.wonShown=1;$('pWin').classList.add('open')}saveGame();if(rw&&G.rift)setTimeout(riftAfterWin,G.testFast?0:300)}
function respawn(){
 const p=G.p;if(G.rift)riftEnd(true);$('pDead').classList.remove('open');p.gold=Math.floor(p.gold*.9);p.hp=Math.round(p.maxHp*.5);p.mp=p.maxMp;
 for(const id in p.allies){const s=allyStats(id,p.lvl);Object.assign(p.allies[id],{hp:Math.round(s.maxHp*.5),mp:s.maxMp})}
 const bt=G.bt;if(bt)for(const g of bt.foes)if(g.map)g.map.cool=6;
 G.bt=null;G.scene='play';setBattleUI(false);startTrans(G.zi,null);saveGame();
}
/* ---- DÜŞMAN MEKANİKLERİ ---- */
const MECH={
 shield:{n:'Kalkanlı',ic:'🛡',c:'#8ac8ff',d:'Canının %35\'i kadar kalkanla başlar. Kalkan kırılınca 1 tur sersemler.'},
 summoner:{n:'Çağırıcı',ic:'☄',c:'#c890ff',d:'Her 3 turda zayıf bir yardımcı çağırır. Önce onu öldür!'},
 healer:{n:'Şifacı',ic:'✚',c:'#7be07b',d:'Her 2 turda en yaralı dostunu %18 iyileştirir (kendini %10; bosslar kendini iyileştiremez).'},
 reflect:{n:'Yansıtıcı',ic:'◈',c:'#ffe08a',d:'Büyü (fiziksel olmayan) hasarın %30\'unu saldırana yansıtır.'},
 enrage:{n:'Öfkelenen',ic:'♨',c:'#ff6a4a',d:'Canı %40\'ın altına inince öfkelenir: +%50 saldırı, daha hızlı.'},
 charger:{n:'Güç Toplayan',ic:'⚡',c:'#ffb040',d:'Her 4 turda bir güç toplar, sonraki turda tüm takıma ağır vurur. Uyarı gelince savunmaya geç!'}
};
const MECHK=Object.keys(MECH);
(function assignMechs(){let sd=1234;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
 ZONES.forEach((Z,zi)=>{const ms=Z.mons.slice();const n=zi===0?1:zi<4?2:3;const pool=zi<2?['shield','charger','enrage']:MECHK;
  ms.sort(()=>R()-.5).slice(0,n).forEach((k,i)=>{EN[k].mech=[pool[Math.floor(R()*pool.length)]]});
  for(const k of (Z.rare||[]))EN[k].mech=[MECHK[Math.floor(R()*MECHK.length)]];
  for(const f of (Z.fbs||[])){const a=MECHK[Math.floor(R()*MECHK.length)];let b=MECHK[Math.floor(R()*MECHK.length)];if(b===a)b='charger';EN[f.key].mech=[a,b].filter((x,i,A)=>A.indexOf(x)===i)}
  if(EN[Z.boss])EN[Z.boss].mech=['charger']})})();
function mechInit(f){const m=(f.d.mech||[]).slice();if(f.elite&&!f.added&&Math.random()<.4){const x=pick(MECHK);if(!m.includes(x))m.push(x)}if(G.rift&&G.rift.mods.includes('shieldall')&&!m.includes('shield'))m.push('shield');
 f.mech=m;f.turnN=0;if(m.includes('shield')){f.shdMax=f.shd=Math.round(f.maxHp*.35)}}
const hasM=(f,k)=>f.mech&&f.mech.includes(k);
const mechTag=f=>(f.mech||[]).map(k=>MECH[k].ic).join('');
/* düşmanın tur başı mekaniği; true dönerse tur harcanmıştır */
async function mechTurn(u){const bt=G.bt;u.turnN=(u.turnN||0)+1;
 if(hasM(u,'healer')&&u.turnN%2===0){const hurt=bt.foes.filter(f=>f.alive&&f.hp<f.maxHp*.7&&!(f===u&&(u.boss||u.d.fb))).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0];if(hurt){setMsg(u.name+': Şifa Işığı → '+hurt.name,2);u.atkA={t0:G.t};fxAt(hurt,'heal',1.2);await healUnit(hurt,hurt.maxHp*(hurt===u?.1:.18));u.atkA=null;return true}}
 if(hasM(u,'summoner')&&u.turnN%3===0&&bt.foes.filter(f=>f.alive).length<5&&!((u.boss||u.d.fb)&&bt.foes.some(f=>f.alive&&f.added&&f.summonBy===u))){const base=u.d.base||u.type;const pool=(G.Z.mons||[]).filter(k=>!EN[k].rare);const t=EN[base]&&!EN[base].boss&&!EN[base].fb?base:pick(pool);
  const n0=bt.foes.length;await doSpec(u,{n:'Çağrı',call:[t],cnt:1},'Çağrı');for(const f of bt.foes.slice(n0))f.summonBy=u;return true}
 if(hasM(u,'charger')&&!u.charging&&u.turnN%4===0){const sp={n:u.boss?'Kıyamet Darbesi':'Yıkım Darbesi',pow:u.boss?1.9:1.7,tgt:'all',charge:1,el:(u.d.a||[]).map(a=>a.el).find(e=>e&&e!=='phys')||'phys'};await doSpec(u,sp,sp.n);return true}
 return false}
/* hasar öncesi kalkan emilimi */
function mechAbsorb(t,d){if(!(t.shd>0))return d;const ab=Math.min(t.shd,d);t.shd-=ab;popup(t,'🛡 -'+fmtN(ab),'#8ac8ff',16);if(t.shd<=0){t.shd=0;t.st.stun=Math.max(t.st.stun||0,2);setMsg(t.name+': KALKAN KIRILDI! Sersemledi.',2);burst(unitX(t),unitY(t)-unitH(t)*.5,'#8ac8ff',26,260,.6,4);sfx('mace');shake(6)}return d-ab}
async function mechAfterHit(u,t,r,el){if(hasM(t,'reflect')&&el!=='phys'&&u.side==='p'&&u.alive&&r.d>0){const rd=Math.max(1,Math.round(r.d*.3));u.hp=Math.max(1,u.hp-rd);popup(u,'◈ -'+fmtN(rd),'#ffe08a',16)}}
async function mechPhases(){const bt=G.bt;for(const f of bt.foes){if(!f.alive)continue;const fr=f.hp/f.maxHp;
  if(hasM(f,'enrage')&&!f.enr&&fr<.4){f.enr=1;f.atkMul=(f.atkMul||1)*1.5;f.spd+=4;popup(f,'ÖFKELENDİ!','#ff6a4a',24);setMsg(f.name+' öfkelendi!',2);f.flash=.5;sfx('hiss-big');await wait(700)}
  if(f.boss&&!f.d.phase){if(!f.ph2&&fr<=.6){f.ph2=1;f.atkMul=(f.atkMul||1)*1.25;bt.banner={s:'FAZ 2',t:1.6,col:'#ff5a4a',sub:f.d.n};setMsg(f.d.n.split(',')[0]+' öfkeyle kükrüyor! Yardımcılar geliyor!',3);shake(10);sfx('hiss-big');fxAt(f,'black',2);await wait(900);
    const mm=(f.d.mm&&f.d.mm.length?f.d.mm:G.Z.mons).slice(0,2);await doSpec(f,{n:'Sürü Çağrısı',call:mm,cnt:G.zi<3?1:2},'Sürü Çağrısı')}
   if(!f.ph3&&fr<=.3){f.ph3=1;f.atkMul=(f.atkMul||1)*1.2;f.spd+=4;bt.banner={s:'SON FAZ',t:1.8,col:'#ff2020',sub:f.d.n};setMsg('Son direniş! Boss her 3 turda bir Kıyamet Darbesi hazırlıyor.',3);if(!f.mech.includes('charger'))f.mech.push('charger');f.turnN=3;shake(14);sfx('hiss-big');fxAt(f,'black',2.4);await wait(1000)}}
  if(f.d.fb&&!f.ph2&&fr<=.5){f.ph2=1;f.atkMul=(f.atkMul||1)*1.3;bt.banner={s:'ÖFKE',t:1.4,col:'#ff8a30',sub:f.d.n.split(',')[0]};shake(8);await wait(700)}}}
/* ---- ELEMENT TEPKİLERİ ---- */
const REAC={elec:{n:'ELEKTRİK ÇARPMASI',c:'#ffe24a'},freeze:{n:'DONMA',c:'#9ad8ff'},steam:{n:'BUHAR',c:'#e0e8ff'},firestorm:{n:'ALEV FIRTINASI',c:'#ff7a3a'},shatter:{n:'PARAMPARÇA',c:'#c8f0ff'},toxic:{n:'ZEHİRLİ PATLAMA',c:'#8aff6a'}};
function reactMul(t,el){if(!t.st)return[1,null];
 if(t.st.wet&&el==='thun')return[1.8,'elec'];if(t.st.wet&&el==='ice'){delete t.st.wet;return[1.2,'freeze']}if(t.st.wet&&el==='fire'){delete t.st.wet;return[.85,'steam']}
 if(t.st.burn&&el==='wind')return[1.5,'firestorm'];if(t.st.freeze&&(el==='phys'||el==='earth')){delete t.st.freeze;return[2,'shatter']}if(t.st.poison&&el==='fire'){delete t.st.poison;return[1.4,'toxic']}return[1,null]}
async function reactAfter(u,t,r,reac){const bt=G.bt,R=REAC[reac];if(!R)return;popup(t,R.n+'!',R.c,24);shake(6);p_reacN();
 const others=(t.side==='e'?bt.foes:bt.heroes).filter(o=>o.alive&&o!==t);
 if(reac==='elec'){for(const o of others)if(o.st.wet){fxAt(o,'thun',1);await dealRaw(o,Math.max(1,Math.round(r.d*.4)),'#ffe24a','Elektrik')}}
 else if(reac==='freeze'){if(t.alive)t.st.freeze=Math.max(t.st.freeze||0,1)}
 else if(reac==='steam'){if(t.alive)t.st.blind=Math.max(t.st.blind||0,2)}
 else if(reac==='firestorm'){for(const o of others){o.st.burn=Math.max(o.st.burn||0,3);popup(o,'Yanma','#ff7a3a',14)}}
 else if(reac==='toxic'){for(const o of others){o.st.poison=Math.max(o.st.poison||0,3);popup(o,'Zehir','#8aff6a',14)}}}
function p_reacN(){const p=G.p;if(p)p.reacN=(p.reacN||0)+1}
if(!ST.wet)ST.wet={n:'Islak',c:'#5aa0ff',d:4};
/* ---- HAVA DURUMU ↔ SAVAŞ ---- */
WX.clear.fx={fire:.1};
// durum etkisi şansı çarpanları (+%) ve hava kaynaklı rastgele etkiler
const WXST={clear:{burn:.2},rain:{burn:-.5,freeze:.15},storm:{stun:.35,burn:-.3},snow:{freeze:.35,slow:.25,burn:-.2},fog:{blind:.35,sleep:.2},sand:{blind:.25,slow:.15},ash:{burn:.35,poison:.15,freeze:-.4}};
const WXPROC={rain:['wet',.15,3,'Yağmur hedefi ıslattı'],storm:['stun',.06,1,'Şimşek çarptı'],snow:['slow',.1,2,'Kar ayakları ağırlaştırdı'],sand:['blind',.07,2,'Kum gözlere doldu'],ash:['burn',.08,2,'Kızgın kül tutuştu']};
const wxKey=()=>(G.wx&&G.wx.k)||'clear';
function wxActive(){return !G.rift}
{const _as=applySt;applySt=function(t,spec,src){if(!wxActive()||!spec)return _as.apply(this,arguments);const M=WXST[wxKey()]||{};let sp=spec;
  if(spec.st){sp=Object.assign({},spec,{st:spec.st.map(([k,c,d])=>[k,Math.max(0,c*(1+(M[k]||0))),d])})}
  const r=_as.call(this,t,sp,src);
  const P=WXPROC[wxKey()];if(P&&spec.pow>0&&t&&t.alive&&!(t.st&&t.st[P[0]])&&Math.random()<P[1]*(t.boss?.5:1)){t.st[P[0]]=P[2];popup(t,ST[P[0]]?ST[P[0]].n:P[0],'#9ad0ff',14)}
  return r}}
function wxBattleLines(){const k=wxKey(),W=WX[k]||WX.clear,f=Object.assign({},W.fx);if(isNight()){f.dark=(f.dark||0)+.2;f.holy=(f.holy||0)-.1}const out=[];
 for(const e in f)if(f[e])out.push('<span class="'+(f[e]>0?'up':'dn')+'">'+(EL[e]?EL[e].n:e)+' hasarı '+(f[e]>0?'+':'')+Math.round(f[e]*100)+'%</span>');
 const M=WXST[k]||{};for(const s in M)out.push('<span class="'+(M[s]>0?'up':'dn')+'">'+(ST[s]?ST[s].n:s)+' şansı '+(M[s]>0?'+':'')+Math.round(M[s]*100)+'%</span>');
 const P=WXPROC[k];if(P)out.push('<span class="up">Vuruşlar %'+Math.round(P[1]*100)+' ihtimalle '+(ST[P[0]]?ST[P[0]].n:P[0])+' etkisi verir</span>');
 if(isNight())out.push('<span>Gece: karanlık güçlenir, ışık zayıflar</span>');return out}
// savaş menüsündeki yeteneklere hava rozeti
function wxBadges(){const cmd=$('btCmd');if(!cmd||G.rift)return;cmd.querySelectorAll('.bsk[class*="el_"]:not([data-wx])').forEach(b=>{b.dataset.wx=1;const m=/el_(\w+)/.exec(b.className);if(!m)return;const v=wxMul(m[1]);if(Math.abs(v-1)<.01)return;const i=document.createElement('i');i.className='wxb '+(v>1?'up':'dn');i.textContent=(v>1?'▲':'▼')+Math.round(Math.abs(v-1)*100)+'%';i.title='Hava etkisi';b.appendChild(i)})}
setInterval(()=>{try{if(G.bt){wxChipUpd();wxBadges()}}catch(e){}},250);
/* ---- DENGE: 1-100 yayılım ---- */
// zorluk rengi (WoW mantığı): kırmızı çok güçlü, turuncu güçlü, sarı denk, yeşil kolay, gri önemsiz
function lvlCol(L){const p=G.p;if(!p)return'#f6ecd0';const d=L-p.lvl;return d>=5?'#ff4a3a':d>=3?'#ff9a2a':d>=-2?'#ffe14a':d>=-7?'#6fdc6f':'#9a9a9a'}
// düşmanlar daha dayanıklı ve sert
{const _fs=foeStats;foeStats=function(d,L,elite){const o=_fs.apply(this,arguments),k=Math.min(1,(L+2)/12);o.maxHp=Math.round(o.maxHp*(1+.2*k));o.atk=Math.round(o.atk*(1+(d.boss?.06:.2)*k));if(d.boss)o.maxHp=Math.round(o.maxHp*.92);return o}}
// tecrübe kazancı azaltıldı
{const _xf=xpFor;xpFor=function(){return Math.max(1,Math.round(_xf.apply(this,arguments)*.72))}}
/* ---- temel saldırı: element ikonu ve açıklama ---- */
function atkEl(u){return EL[u.attEl]?u.attEl:'phys'}
function atkSub(u,be){const e=atkEl(u);return '<i class="aelx">'+pxi(e)+(be?' ≈'+fmtN(be.d):' '+EL[e].n)+'</i>'}
function atkTip(u,be,t){const e=atkEl(u),ec=EL[e].c;
 const mk=be&&{weak:'<span class=up>Hedef bu elemente zayıf (×1.6)</span>',res:'<span class=dn>Hedef bu elemente dirençli (×0.5)</span>',imm:'<span class=dn>Hedef bu elemente bağışık</span>'}[be.mark]||'';
 return '<div class=ttl style="color:'+ec+'">Saldırı</div><div class=tsub>Tek hedef · temel vuruş</div><p>Kaynak harcamayan temel saldırı.</p>'+
  '<div class=trow><span>Hasar türü</span><b style="color:'+ec+'">'+elName(e)+'</b></div><div class=trow><span>Güç</span><b>×1</b></div>'+
  (be?'<div class=trow><span>Tahmini hasar</span><b class=gold>≈'+fmtN(be.d)+'</b></div>':'')+(mk?'<div>'+mk+'</div>':'')+'<div class=tft><span>Maliyet yok</span><span>Bekleme yok</span></div>'}
/* ---- ANİMASYON DOKUNUŞLARI ---- */
// kritik/zayıflık vuruşlarında ek darbe sesi
{const _pp=popup;popup=function(u,t){const r=_pp.apply(this,arguments);try{if(G.bt&&/^KRİTİK|ZAYIF!/.test(String(t))){sfx('k:crit',.45);sfx('k2:sword',.5)}}catch(e){}return r}}
/* ---- YENİ BÜYÜ / VURUŞ EFEKTLERİ (fx2 atlası) ---- */
// kritik vuruşta büyük patlama + kısa duraklama hissi
{const _pp=popup;popup=function(u,t){const r=_pp.apply(this,arguments);try{if(G.bt&&/^KRİTİK/.test(String(t)))fxXY('n_crit',unitX(u),unitY(u)-unitH(u)*.5,1.6,.5,1);
  else if(G.bt&&/^\d/.test(String(t))&&u.side==='e'&&Math.random()<.5)fxXY('n_blood',unitX(u)+rnd(-8,8),unitY(u)-unitH(u)*.55,1.4,.4,0)}catch(e){}return r}}
/* ---- vuruş hissi ---- */
// hasar alanda titreme, vuruşta çok kısa donma (darbe hissi)
{const _pp=popup;popup=function(u,t){const r=_pp.apply(this,arguments);try{const bt=G.bt;if(bt&&/^(KRİTİK )?\d/.test(String(t))){u.hs=/^KRİTİK/.test(t)?.32:.2;bt.hstop=Math.max(bt.hstop||0,/^KRİTİK/.test(t)?.1:.05)}}catch(e){}return r}}
/* ---- BÖLGE ATMOSFERLERİ: ortam sesi, müzik, element ve durum etkileri ---- */
// durum şansı
{const _as=applySt;applySt=function(t,spec,src){const A=atmo();if(spec&&spec.st&&!G.rift&&Object.keys(A.st).length){const s2=Object.assign({},spec,{st:spec.st.map(([k,ch,d])=>[k,Math.min(.95,ch*(A.st[k]||1)),d])});return _as.call(this,t,s2,src)}return _as.apply(this,arguments)}}
/* ---- BOSS SAVAŞLARI: daha sert, daha karanlık, daha gürültülü ---- */
{const _nf=newFoe0;newFoe0=function(type,lvl,elite,added){const f=_nf.apply(this,arguments);if(f&&f.boss){f.maxHp=Math.round(f.maxHp*1.3);f.hp=f.maxHp;f.atk=Math.round(f.atk*1.1);f.def=Math.round(f.def*1.08)}return f}}
// boss sesi ve sarsıntı
{let bossAnn=null;setInterval(()=>{const bt=G.bt;if(!bt||!bt.boss){bossAnn=null;return}if(bossAnn!==bt){bossAnn=bt;setTimeout(()=>{sfx('c/single/troll_roars_0_1',.7);G.shake=Math.max(G.shake||0,10)},600)}},200)}
{const _pp=popup;popup=function(u,t){const r=_pp.apply(this,arguments);try{const bt=G.bt;if(bt&&bt.boss&&u&&u.side==='p'&&/^(KRİTİK )?\d/.test(String(t))){G.shake=Math.max(G.shake||0,6);if(Math.random()<.5)voiceOf(bt.foes[0],'hurt')}
  if(bt&&bt.boss&&u&&u.boss&&/öfkeyle|kükredi|çatladı/i.test(String(t))){G.flash=.5}}catch(e){}return r}}
// boss can çubuğu (ekranın üstünde, sıranın altında)
setInterval(()=>{const bt=G.bt,ui=$('bt');let el=$('bossbar');if(!bt||!bt.boss||!ui){if(el)el.remove();return}const b=bt.foes.find(f=>f.boss)||bt.foes[0];if(!b)return;
 if(!el){el=document.createElement('div');el.id='bossbar';el.innerHTML='<b></b><div class="bb"><i class="lag"></i><i class="hp"></i><span></span></div>';ui.appendChild(el)}
 const k=Math.max(0,b.hp/b.maxHp);el.querySelector('b').textContent='☠ '+b.name+' · Sv '+b.lvl;el.querySelector('.hp').style.width=(k*100)+'%';const lag=el.querySelector('.lag');lag.style.width=Math.max(k*100,parseFloat(lag.style.width||100)-1.2)+'%';
 el.querySelector('span').textContent=fmtN(Math.ceil(b.hp))+' / '+fmtN(b.maxHp);el.classList.toggle('enr',k<.5)},60);
/* ---- SAVAŞ BAŞLARKEN AÇIK OLAN HER ŞEY İPTAL ---- */
{const _sb=startBattle;startBattle=async function(){try{
 if(G.gather){G.gather=null}
 const mp=$('pMini');if(mp&&mp.classList.contains('open')){if(typeof MG!=='undefined'&&MG){MG.over=true;MG=null}mp.classList.remove('open')}
 if(G.fish){try{G.fish=null;$('pFish')&&$('pFish').classList.remove('open')}catch(e){}}
 if(G.pz&&!G.pz.won){G.pz=null}
 if(G.openNpc)G.openNpc=null;closeAll(true)}catch(e){console.warn(e)}return _sb.apply(this,arguments)}}

/* ---- TECRÜBE: yaratıklardan daha az ---- */
// (eski ayar; xpFor artık js/balance.js içinde WoW kurallarıyla baştan tanımlanıyor)
{const _xf=xpFor;xpFor=function(d,L,elite,pl){return Math.max(1,Math.round(_xf.apply(this,arguments)*(d&&(d.boss||d.fb)?.8:50/(12+.18*(L||1)))))}}
/* ---- ZORLUK ---- */
{const _nf=newFoe0;newFoe0=function(type,lvl,elite,added){const f=_nf.apply(this,arguments);if(!f)return f;const z=G.zi||0,hm=z<1?1.15:z<4?1.35:1.5,am=z<1?1.05:z<4?1.18:1.28;
 f.maxHp=Math.round(f.maxHp*hm);f.hp=f.maxHp;f.atk=Math.round(f.atk*am);f.def=Math.round(f.def*(z<2?1.05:1.15));if(elite){f.crit+=6}if(z>=3&&!f.boss)f.crit+=4;return f}}
// alışma: aynı yeteneği art arda kullanınca düşman o saldırıya alışır (hasar azalır), başka yeteneğe geçince unutur
{const _ch=calcHit;calcHit=function(a,t,spec,el){const r=_ch.apply(this,arguments);try{if(r&&!r.miss&&r.d>0&&a.side==='p'&&t.side==='e'&&spec&&spec.pow>0){t._ad=t._ad||{};const key=spec.id||spec.n||el||'atk',c=t._ad[key]||0;
 if(c>0){r.d=Math.max(1,Math.round(r.d*Math.max(.5,1-.14*c)));if(c===2&&!t._adMsg){t._adMsg=1;popup(t,'Alıştı!','#c8b8ff',16)}}
 for(const k in t._ad)if(k!==key)t._ad[k]=Math.max(0,t._ad[k]-1);t._ad[key]=c+1}}catch(e){}return r}}
// öfke: elit ve bosslar canı %40'ın altına inince güçlenir
{const _et=endTurn;endTurn=function(u){const r=_et.apply(this,arguments);try{const bt=G.bt;if(bt)for(const f of bt.foes)if(f.alive&&!f._rage&&(f.elite||f.boss||(f.d&&f.d.fb))&&f.hp<f.maxHp*.4){f._rage=1;addBuff(f,'atkup',3);addBuff(f,'haste',2);popup(f,'ÖFKELENDİ!','#ff6a4a',20);try{sfx('hiss-big',.4)}catch(e){}}}catch(e){}return r}}
/* ---- ÖLÜM CEZASI ---- */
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
/* ---- SAHA BOSSLARI: anıt yok, duyuru var; daha zor; kalıcı "Av Şanı" ödülü ---- */
{const _nf=newFoe0;newFoe0=function(type){const f=_nf.apply(this,arguments);try{const d=EN[type];if(f&&d&&d.fb&&!d.dg){f.maxHp=Math.round(f.maxHp*1.55);f.hp=f.maxHp;f.atk=Math.round(f.atk*1.22);f.def=Math.round(f.def*1.2);f.spd=(f.spd||10)+2;f.crit=(f.crit||5)+5}}catch(e){}return f}}
