'use strict';
/* ================= Oyuncu ================= */
REF.def=L=>25+9*L;
function gearSum(p){const s={atk:0,def:0,hp:0,mp:0,str:0,agi:0,int:0,vit:0,crit:0,critd:0,spd:0,life:0,eva:0,regen:0,xp:0,gold:0};for(const k in p.eq){const it=p.eq[k];if(it){const st=itemStats(it);for(const a in st)s[a]=(s[a]||0)+st[a]}}return s}
function recalc(p){
 const C=CLS[p.cls],g=gearSum(p);p.g=g;
 const E={str:p.base.str+g.str,agi:p.base.agi+g.agi,int:p.base.int+g.int,vit:p.base.vit+g.vit};p.E=E;
 p.atk=Math.round(C.atk+E[C.primary]*1.5+(C.primary!=='str'?E.str*.4:0)+(C.primary!=='int'?E.int*.3:0)+p.lvl*2+g.atk);
 p.maxHp=Math.round(C.hp+E.vit*8+(p.lvl-1)*15+g.hp);
 p.maxMp=Math.round(C.mp+E.int*3.5+(p.lvl-1)*4+g.mp);
 p.def=Math.round(4+g.def+E.agi*.3+E.vit*.4+E.str*.2+p.lvl*1.2);
 p.crit=Math.min(75,5+E.agi*.25+g.crit);p.critd=50+g.critd;
 p.spd=C.spd+E.agi*.25+g.spd;p.life=Math.min(25,g.life);p.eva=Math.min(35,g.eva);p.regen=g.regen;p.xpB=g.xp;p.goldB=g.gold;
 if(p.buff){const b=p.buff;if(b.k==='atk')p.atk=Math.round(p.atk*(1+b.v));else if(b.k==='def')p.def=Math.round(p.def*(1+b.v));else if(b.k==='xp')p.xpB+=b.v*100;else if(b.k==='gold')p.goldB+=b.v*100}
 const pv={};for(const id of Object.keys(p.ps||{})){const s=PSX[id];if(!s||s.lv>p.lvl)continue;for(const k in s.fx){if(k==='el'){pv.el=pv.el||{};for(const e in s.fx.el)pv.el[e]=(pv.el[e]||0)+s.fx.el[e]}else pv[k]=(pv[k]||0)+s.fx[k]}}if(typeof talPv==='function')talPv(p,pv);p.pv=pv;
 if(pv.atkP)p.atk=Math.round(p.atk*(1+pv.atkP));if(pv.defP)p.def=Math.round(p.def*(1+pv.defP));if(pv.hpP)p.maxHp=Math.round(p.maxHp*(1+pv.hpP));if(pv.mpP)p.maxMp=Math.round(p.maxMp*(1+pv.mpP));
 if(pv.crit)p.crit+=pv.crit;if(pv.critd)p.critd+=pv.critd;if(pv.spd)p.spd+=pv.spd;if(pv.eva)p.eva+=pv.eva;if(pv.life)p.life+=pv.life;
 for(const k in SETS){const n=setCount(p,k);if(n>=2)applyBonus(p,SETS[k].b2);if(n>=4)applyBonus(p,SETS[k].b4)}
 const SB=p.sub&&SUB[p.sub];if(SB){const P=SB.pas,aw=p.awk?1.5:1;if(P.atk)p.atk=Math.round(p.atk*(1+P.atk*aw));if(P.def)p.def=Math.round(p.def*(1+P.def*aw));if(P.hp)p.maxHp=Math.round(p.maxHp*(1+P.hp*aw));if(P.mp)p.maxMp=Math.round(p.maxMp*(1+P.mp*aw));
  if(P.crit)p.crit+=P.crit*aw;if(P.critd)p.critd+=P.critd*aw;if(P.life)p.life+=P.life*aw;if(P.eva)p.eva+=P.eva*aw;if(P.spd)p.spd+=P.spd*aw}
 p.attEl=p.eq.weapon&&p.eq.weapon.el||'phys';
 p.eres={};for(const k in p.eq){const it=p.eq[k];if(it&&it.el&&k!=='weapon')p.eres[it.el]=(p.eres[it.el]||0)+1}
 if(p.hp>p.maxHp)p.hp=p.maxHp;if(p.mp>p.maxMp)p.mp=p.maxMp;
 p.lookDirty=true;
}
function allyStats(id,L){const A=ALLY[id],aa=G.p&&G.p.allies&&G.p.allies[id],m=(A.rm||1)*(1+((aa&&aa.asc)||0)*.07);return{maxHp:Math.round(A.hp/120*REF.hp(L)*1.05*m),maxMp:Math.round(A.mp*(1+L*.035)),atk:Math.round(A.atk/10*REF.atk(L)*m),def:Math.round(REF.def(L)*.9*m),spd:A.spd+L*.25,crit:8,critd:50}}
function allySlots(p){return p.lvl>=55?3:p.lvl>=30?2:1}
function newPlayer(cls,name,look){
 const C=CLS[cls];
 const p={v:4,cls,name,look,lvl:1,xp:0,gold:50,base:{...C.base},pts:0,eq:{},bag:[],pot:{hp:5,mp:3,cure:2,rev:1,elixir:0},q:{},qdone:[],zone:0,x:0,y:0,hp:1,mp:1,
  allies:{},team:[],summons:[],bes:{},opened:[],visited:[0],bossK:{},mats:{},rareK:{},wbK:{},limit:0,kills:0,battles:0,play:0,
  face:2,walk:0,dest:null,target:null,pend:null,stuck:0,safeT:0,sk:{},load:[],ps:{},psl:[],tal:{},skm:{},skillResetV:1,sub:null,awk:false,cq:null,ach:{},rep:{},daily:null};
 const first=SK[cls].filter(s=>s.lv<=1);for(const s of first){p.sk[s.id]=1;p.load.push(s.id)}
 p.eq.weapon=genItem(1,0,'weapon',cls);p.eq.chest=genItem(1,0,'chest',cls);p.eq.legs=genItem(1,0,'legs',cls);
 recalc(p);p.hp=p.maxHp;p.mp=p.maxMp;return p;
}
const SAVEKEY=s=>'eldoria_v4_s'+s;
const SAVEF=['v','_nm53','cls','name','look','lvl','xp','gold','base','pts','eq','bag','pot','q','qdone','zone','x','y','hp','mp','allies','team','summons','bes','opened','visited','bossK','limit','kills','battles','play','mats','rareK','wbK','sk','load','ps','psl','sub','awk','cq','ach','rep','buff','fog','bounty','btyN','gpity','gpulls','recent','puz','fbK','towerBest','dgCD','dgClr','dgN','clock','prof','tal','daily','skillResetV','invN','reacN','dailyN','skm','shards','vistas','fishN','fishLeg','mount','mounts','rcp'];
function serialize(p){const o={};SAVEF.forEach(k=>o[k]=p[k]);o.ts=Date.now();return o}
function resetLegacySkillState(o){if(!o||o.skillResetV===1)return false;o.sk={};o.load=[];o.ps={};o.psl=[];o.tal={};o.talFree={};o.skm={};o.skillResetV=1;return true}
function loadSave(s){try{const t=localStorage.getItem(SAVEKEY(s));if(!t)return null;const o=JSON.parse(t);if(!o||!CLS[o.cls]||o.v!==4)return null;if(resetLegacySkillState(o))localStorage.setItem(SAVEKEY(s),JSON.stringify(o));for(const k of ['mats','rareK','sk','ach','rep','ps','tal','skm'])o[k]=o[k]||{};o.load=o.load||[];o.psl=o.psl||[];return o}catch(e){return null}}
function migrateAllSavedSkillStates(){for(let s=0;s<5;s++){try{const k=SAVEKEY(s),raw=localStorage.getItem(k);if(!raw)continue;const o=JSON.parse(raw);if(!o||!CLS[o.cls]||o.v!==4)continue;if(resetLegacySkillState(o))localStorage.setItem(k,JSON.stringify(o))}catch(e){console.warn('Yetenek kaydı temizlenemedi:',s,e)}}}
migrateAllSavedSkillStates();
function restorePlayer(o){const p=newPlayer(o.cls,o.name,o.look);for(const k of SAVEF)if(o[k]!==undefined)p[k]=o[k];p.pot=Object.assign({hp:0,mp:0,cure:0,rev:0,elixir:0},o.pot);legUpgradeOld(p);recalc(p);p.hp=cl(o.hp||1,1,p.maxHp);p.mp=cl(o.mp||0,0,p.maxMp);return p}
function saveGame(){try{if(!G.p||G.scene==='title'||G.scene==='boot'||G.testFast)return;localStorage.setItem(SAVEKEY(G.slot),JSON.stringify(serialize(G.p)))}catch(e){console.warn(e)}}
/* ---- Düşman ölçekleme ---- */
function foeStats(d,L,elite){
 const eDef=d.def*REF.def(L)*.55,early=Math.min(1,(L+3)/20);
 const hp=(.75+.25*early)*d.hp*(d.boss?(L<12?3.5:4.3)*(1+L/150):4.4*(1+L/60))*REF.atk(L)*dmgFactor(eDef,L)*(elite?2.2:1)*(d.rare?1.8:1)*(d.fb?5:1);
 const atk=(.5+.5*early)*(d.atk||1)*.075*(d.boss?1:1+L/220)*REF.hp(L)/dmgFactor(REF.def(L),L)*(elite?1.3:1)*(d.rare?1.15:1)*(d.fb?1.6:1)*(d.boss?(d.acts>1?.8:1.02):1);
 return{maxHp:Math.round(hp),atk:Math.round(atk),def:Math.round(eDef),spd:(d.spd||10)+L*.25};
}
function xpFor(d,L,elite,pl){let x=(d.xp||1)*need(L)/36*(elite?2.5:1)*(d.rare?6:1)*(d.fb?9:1)*(d.boss?2:1);const diff=pl-L;if(diff>5)x*=Math.max(.1,1-(diff-5)*.15);return Math.max(1,Math.round(x))}
function goldFor(d,L,elite){return Math.round((d.g||1)*(2+L*1.3)*(elite?3:1)*(d.rare?8:1)*(d.fb?14:1)*(d.boss?9:1)*(d.evt?4:1)*rnd(.8,1.25))}
function addXp(n){
 const p=G.p;if(p.lvl>=MAXLV)return 0;p.xp+=Math.round(n*(1+(p.xpB||0)/100));let ups=0;
 while(p.lvl<MAXLV&&p.xp>=need(p.lvl)){p.xp-=need(p.lvl);p.lvl++;ups++;for(const k in p.base)p.base[k]++;p.base[CLS[p.cls].primary]++;p.pts+=3;recalc(p);p.hp=p.maxHp;p.mp=p.maxMp;
  for(const id in p.allies){const s=allyStats(id,p.lvl);Object.assign(p.allies[id],{hp:s.maxHp,mp:s.maxMp})}if(p.lvl%10===0&&typeof gGrant==='function')gGrant(1,'Seviye '+p.lvl)}
 if(p.lvl>=MAXLV)p.xp=0;
 if(ups&&G.scene==='play'){banner('SEVİYE '+p.lvl,'3 nitelik puanı kazandın');sfx('fanfare-short');levelFx()}
 return ups;
}
function giveItem(it){const p=G.p;if(p.bag.length<bagMax(p)){p.bag.push(it);return true}p.gold+=sellPrice(it);toast('Çanta dolu: '+it.name+' satıldı (+'+sellPrice(it)+')');return false}

/* ---- Malzemeler ve ganimet tabloları ---- */
function addMat(n,c){const p=G.p;p.mats[n]=(p.mats[n]||0)+c}
const rollW=w=>{let s=w.reduce((a,b)=>a+b,0),x=Math.random()*s;for(let i=0;i<w.length;i++){x-=w[i];if(x<=0)return i}return 0};
// ağırlıklar: [Sıradan, Seyrek, Nadir, Destansı, Efsanevi, Mitik]
const DROPT={norm:[68,25,6,.9,.1,0],elite:[0,55,35,9,1,0],rare:[0,0,55,37,7.5,.5],fb:[0,0,30,52,16,2],boss:[0,0,35,47,15,3],gob:[0,0,20,55,22,3],mimic:[0,50,40,9,1,0],wb:[0,0,0,30,60,10]};
function rollDrops(f){
 const p=G.p,L=f.lvl,out=[],g=(t)=>genItem(L+(f.boss?2:0)+ri(-1,1),rollW(DROPT[t]),undefined,p.cls,{anyCls:true});
 if(f.added){if(Math.random()<.04)out.push(g('norm'));return out}
 if(f.d.wb){out.push(sigItem(f.type,p.cls));out.push(g('wb'))}
 else if(f.boss){out.push(g('boss'),g('boss'),g('boss'));if(Math.random()<.4)out.push(g('boss'));if(f.d.sig&&Math.random()<.35)out.push(sigItem(f.type,p.cls))}
 else if(f.d.fb){out.push(g('fb'),g('fb'));if(Math.random()<.35)out.push(g('fb'))}
 else if(f.d.rare){out.push(g('rare'));if(Math.random()<.5)out.push(g('rare'))}
 else if(f.d.evt){out.push(g('gob'),g('gob'),g('rare'));if(Math.random()<.5)out.push(g('gob'))}
 else if(f.d.mimic)out.push(g('mimic'),g('mimic'));
 else if(f.elite){if(Math.random()<.6)out.push(g('elite'))}
 else if(Math.random()<.12)out.push(g('norm'));
 return out;
}

function heroLimit(p){const C=CLS[p.cls],SB=p.sub&&SUB[p.sub],L=Object.assign({},SB?SB.limit:C.limit);if(p.awk&&L.pow)L.pow*=1.4;if(p.awk&&L.heal)L.heal*=1.4;return L}

function applyBonus(p,b){for(const k in b){const v=b[k];if(k==='atk')p.atk=Math.round(p.atk*(1+v));else if(k==='def')p.def=Math.round(p.def*(1+v));else if(k==='hp')p.maxHp=Math.round(p.maxHp*(1+v));else if(k==='mp')p.maxMp=Math.round(p.maxMp*(1+v));else if(k==='crit')p.crit+=v;else if(k==='critd')p.critd+=v;else if(k==='life')p.life+=v;else if(k==='eva')p.eva+=v;else if(k==='spd')p.spd+=v}}
