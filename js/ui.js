/* ================= Arayüz v4 ================= */
function setT(id,v){const el=$(id);if(el&&el._v!==v){el._v=v;el.textContent=v}}
function setH(id,v){const el=$(id);if(el&&el._h!==v){el._h=v;el.innerHTML=v}}
function setW(id,pct){const el=$(id),v=Math.round(cl(pct,0,100)*10)/10+'%';if(el&&el._v!==v){el._v=v;el.style.width=v}}
function toast(m,html){const d=document.createElement('div');d.className='toast';if(html)d.innerHTML=m;else d.textContent=m;const T=$('toasts');T.appendChild(d);while(T.children.length>4)T.firstChild.remove();setTimeout(()=>d.remove(),3200);if(G.p&&G.scene==='play')feed(html?m:esc(m))}
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const txa=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function feed(m,imp){const F=$('feed');if(!F)return;const d=document.createElement('div');d.className='fl'+(imp?' imp':'');d.innerHTML=m;F.appendChild(d);while(F.children.length>7)F.firstChild.remove();setTimeout(()=>d.classList.add('old'),12000)}
const PANELS=['pInv','pQuest','pNpc','pMenu','pWorld','pBes','pTeam','pSkills','pAch','pMap','pPuz','pFish'];
const anyPanel=()=>PANELS.some(id=>$(id).classList.contains('open'));
function closeAll(keepDead){PANELS.forEach(id=>$(id).classList.remove('open'));G.openNpc=null;hideTip();if(!keepDead)$('pDead').classList.remove('open')}
function openPanel(id){closeAll(true);$(id).classList.add('open');blip(440);refreshUI()}
function togglePanel(id){if($(id).classList.contains('open')){$(id).classList.remove('open');hideTip()}else openPanel(id)}
const elPill=e=>'<span class="elp" style="color:'+EL[e].c+'">'+pxi(e)+' '+EL[e].n+'</span>';
/* ---- İkonlar: piksel atlas (WI) önce, sonra yetenek atlası ---- */
const icoHTML=(key,size)=>{size=size||48;return '<canvas class="ico" width="'+size*2+'" height="'+size*2+'" style="width:'+size+'px;height:'+size+'px" data-ico="'+key+'"></canvas>'};
const icoFill=key=>'<canvas class="icf" width="96" height="96" data-ico="'+key+'"></canvas>';
function paintIco(cn,key){const c=cn.getContext('2d'),W=cn.width;c.clearRect(0,0,W,cn.height);let r=WI[key],im='assets/w/icons.png',pix=true;if(!r){r=MAN.icons[key];im='assets/icons.png';pix=false}if(!r)return;const I=img(im);if(!I||!I.complete||!I.naturalWidth){delete cn.dataset.p;loadImg(im).then(()=>paintIcons($('ui')));return}
 const s=pix?Math.max(1,Math.floor(Math.min(W/r[2],W/r[3])*.95*4)/4):Math.min(W/r[2],W/r[3])*.92;c.imageSmoothingEnabled=!pix;c.drawImage(I,r[0],r[1],r[2],r[3],Math.round((W-r[2]*s)/2),Math.round((W-r[3]*s)/2),Math.round(r[2]*s),Math.round(r[3]*s))}
function paintIcons(root){(root||document).querySelectorAll('canvas[data-ico]:not([data-p])').forEach(cn=>{cn.dataset.p=1;paintIco(cn,cn.dataset.ico)})}
let PAINTQ=false;
new MutationObserver(()=>{if(PAINTQ)return;PAINTQ=true;requestAnimationFrame(()=>{PAINTQ=false;paintIcons($('ui'))})}).observe($('ui'),{childList:true,subtree:true});
/* ---- Eşya hücresi ve ipucu ---- */
function upDelta(it){const p=G.p;if(!p||!canUse(it,p)||SLOTS.indexOf(it.slot)<0)return null;const cur=p.eq[it.slot];if(cur===it)return null;return Math.round(itemScore(it)-itemScore(cur))}
function itemCell(it,act,extra){
 if(!it)return '<div class="cell empty"'+(act?' data-act="'+act+'"':'')+'></div>';
 const p=G.p,use=!p||canUse(it,p),d=upDelta(it),lowLv=p&&p.lvl<it.req;
 return '<div class="cell r'+it.rar+(use?'':' lock')+(broken(it)?' brk':'')+(it.set?' set':'')+'" data-act="'+act+'" data-tip="'+it.id+'">'+icoFill(itemIconKey(it))+
  (it.enh?'<em class="enh e'+(it.enh>=12?3:it.enh>=9?2:it.enh>=7?1:0)+'">+'+it.enh+'</em>':'')+(it.el?'<u class="elu">'+pxi(it.el)+'</u>':'')+
  (d!=null&&d!==0&&act!=='x'?'<i class="dl '+(d>0?'up':'dn')+'">'+(d>0?'+':'')+d+'</i>':'')+(lowLv?'<i class="lv">Sv'+it.req+'</i>':'')+
  (it.dur!=null&&it.dur<it.mdur*.25?'<b class="dur'+(broken(it)?' x':'')+'"></b>':'')+(extra||'')+'</div>';
}
function statLines(it){const s=itemStats(it),c=G.p&&G.p.eq[it.slot]&&G.p.eq[it.slot]!==it?itemStats(G.p.eq[it.slot]):null;
 const keys=Object.keys(s);if(c)for(const k in c)if(!keys.includes(k))keys.push(k);
 return keys.map(k=>{const v=s[k]||0,dv=c?Math.round(((v)-(c[k]||0))*10)/10:null;return '<div class="sl"><span>'+STN[k]+'</span><b>'+(v?'+'+(Math.round(v*10)/10)+(PCT[k]||k==='crit'?'%':''):'—')+'</b>'+(dv?'<i class="'+(dv>0?'up':'dn')+'">'+(dv>0?'+':'')+dv+'</i>':'')+'</div>'}).join('')}
function itemTipHTML(it){
 const R=RAR[it.rar],p=G.p,use=!p||canUse(it,p);
 let h='<div class="tipbox r'+it.rar+'"><div class="tnm" style="color:'+R.c+'">'+esc(it.name)+(it.enh?' <span class="enhT">+'+it.enh+'</span>':'')+'</div>';
 h+='<div class="tsub">'+R.n+' '+SLOTN[it.slot]+(it.slot!=='ring'&&it.slot!=='amulet'?' · <span class="'+(use?'':'dn')+'">'+CLS[it.cls].name+(it.slot!=='weapon'&&it.slot!=='offhand'?' ('+ARMN[ARMT[it.cls]]+')':'')+'</span>':'')+'</div>';
 h+='<div class="tsub">Eşya Sv '+it.ilvl+' · <span class="'+(p&&p.lvl<it.req?'dn':'')+'">Gereken Sv '+it.req+'</span></div>';
 if(it.el)h+='<div class="tel">'+elPill(it.el)+(it.slot==='weapon'?' saldırı elementi':' direnci (%20)')+'</div>';
 h+='<div class="tst">'+statLines(it)+'</div>';
 if(it.enh)h+='<div class="mt">Basma bonusu: tüm değerler ×'+enhMul(it).toFixed(2)+'</div>';
 if(it.set){const S=SETS[it.set],n=p?setCount(p,it.set):0;h+='<div class="tset"><b>'+S.n+' Seti</b> ('+n+'/4)<br><span class="'+(n>=2?'ok':'mt')+'">(2) '+bonusTxt(S.b2)+'</span><br><span class="'+(n>=4?'ok':'mt')+'">(4) '+bonusTxt(S.b4)+' + pelerin</span></div>'}
 if(it.dur!=null)h+='<div class="tdur '+(broken(it)?'dn':it.dur<it.mdur*.25?'warn':'')+'">Dayanıklılık '+it.dur+' / '+it.mdur+(broken(it)?' — KIRIK! Hiçbir değer vermez':'')+'</div>';
 if(!use)h+='<div class="dn">Sınıfın bu eşyayı kullanamaz.</div>';
 const d=upDelta(it);if(d!=null)h+='<div class="'+(d>0?'up':d<0?'dn':'mt')+'">Kuşanılana göre güç: '+(d>0?'▲ +':d<0?'▼ ':'= ')+d+'</div>';
 h+='<div class="mt tval">Satış: '+fmtN(sellPrice(it))+' altın</div></div>';return h;
}
const bonusTxt=b=>Object.keys(b).map(k=>(b[k]<1&&!PCT[k]&&k!=='crit'&&k!=='spd'?'+%'+Math.round(b[k]*100):'+'+b[k]+(PCT[k]||k==='crit'?'%':''))+' '+STN[k]).join(', ');
function findItem(id){const p=G.p;for(const s of SLOTS)if(p.eq[s]&&p.eq[s].id===id)return p.eq[s];return p.bag.find(x=>x.id===id)||G.shop.find(x=>x.id===id)||(G.vicDrops||[]).find(x=>x.id===id)}
function showTip(el,ev){const id=el.dataset.tip;let html;if(id){const it=findItem(id);if(!it)return;html=itemTipHTML(it)}else if(el.dataset.stt)html=statTip(el.dataset.stt);else if(el.dataset.skt)html=skillTip(el.dataset.skt);else if(el.dataset.tx)html='<div class="tipbox txt">'+el.dataset.tx+'</div>';else return;const t=$('tip');t.innerHTML=html;t.hidden=false;posTip(ev)}
function posTip(ev){const t=$('tip'),r=$('stage').getBoundingClientRect();let x=ev.clientX-r.left+16,y=ev.clientY-r.top+12;if(x+t.offsetWidth>r.width)x=ev.clientX-r.left-t.offsetWidth-12;if(y+t.offsetHeight>r.height)y=r.height-t.offsetHeight-6;t.style.left=x+'px';t.style.top=Math.max(4,y)+'px'}
function hideTip(){$('tip').hidden=true}
$('ui').addEventListener('mouseover',e=>{const el=e.target.closest('[data-tip],[data-stt],[data-skt],[data-tx]');if(el)showTip(el,e);else hideTip()});
$('ui').addEventListener('mousemove',e=>{if(!$('tip').hidden)posTip(e)});
/* ---- Stat açıklamaları ---- */
function statTip(k){const p=G.p,C=CLS[p.cls],pr=C.primary;
 const T={str:['Güç',(pr==='str'?'+1.5 Saldırı (ana özelliğin)':'+0.4 Saldırı')+', +0.2 Savunma'],agi:['Çeviklik',(pr==='agi'?'+1.5 Saldırı (ana özelliğin), ':'')+'+0.25% Kritik, +0.25 Hız, +0.3 Savunma'],
  int:['Zeka',(pr==='int'?'+1.5 Saldırı ve iyileştirme gücü (ana özelliğin), ':'+0.3 Saldırı, ')+'+3.5 '+C.res],vit:['Dayanıklılık','+8 Can, +0.4 Savunma']};
 if(T[k])return '<div class="tipbox"><div class="tnm">'+T[k][0]+(k===pr?' <small class="gold">· ana özellik</small>':'')+'</div><div class="mt">Her puan şunları verir:</div>'+T[k][1].split(', ').map(x=>'<div class="trow"><span>'+x.replace(/^[+−-][\d.,%]+\s*/,'').replace(/\s*\(ana özelliğin\)/,'')+'</span><b class="up">'+(x.match(/^[+−-][\d.,%]+/)||[''])[0]+'</b></div>').join('')+'</div>';
 const D={atk:'Tüm hasarın temeli. Yetenek gücü bununla çarpılır.',def:'Gelen hasarı azaltır (düşman seviyesine göre ölçeklenir).',crit:'Kritik vuruş şansı. Kritik ×1.6 civarı vurur.',critd:'Kritik vuruşların ek çarpanı.',spd:'Savaşta sıra önceliği ve haritada yürüme hızı.',life:'Verdiğin hasarın bu kadarı can olarak döner.',eva:'Saldırıdan tamamen kaçınma şansı.',hp:'Can',mp:C.res+': yetenekler bunu harcar. Savaşta her turda %5 yenilenir.'};
 return '<div class="tipbox"><div class="tnm">'+(STN[k]||k)+'</div><div>'+(D[k]||'')+'</div></div>'}
/* ---- Karakter paneli ---- */
let PREV=null;
function renderInv(){
 const p=G.p,C=CLS[p.cls];
 const eqc=s=>'<div class="eqs"><span>'+SLOTN[s]+'</span>'+itemCell(p.eq[s],'selq:'+s)+'</div>';
 $('eqL').innerHTML=['helm','chest','legs','boots','gloves'].map(eqc).join('');$('eqR').innerHTML=['weapon','offhand','ring','amulet'].map(eqc).join('');
 const SB=p.sub&&SUB[p.sub];
 let st='<div class="cname"><b>'+esc(p.name)+'</b><span style="color:'+C.col+'">'+C.name+(SB?' · <i style="color:'+SB.col+'">'+SB.n+(p.awk?' (Uyanmış)':'')+'</i>':'')+'</span><small>Sv '+p.lvl+' · '+fmtN(p.xp)+' / '+fmtN(need(p.lvl))+' TP</small></div>';
 st+='<div class="pts">'+(p.pts?'<b class="up">'+p.pts+' puan dağıtılabilir</b>':'<span class="mt">Dağıtılacak puan yok</span>')+'</div>';
 for(const k of ['str','agi','int','vit']){st+='<div class="srow" data-stt="'+k+'"><span>'+STN[k]+(k===C.primary?' ★':'')+'</span><b>'+p.E[k]+'</b><small class="mt">('+p.base[k]+'+'+(p.E[k]-p.base[k])+')</small>'+(p.pts?'<button class="pb" data-act="stat:'+k+'">+</button><button class="pb" data-act="stat5:'+k+'">+5</button>':'')+'</div>'}
 st+='<div class="sgrid">'+[['atk',p.atk],['def',p.def],['hp',p.maxHp],['mp',p.maxMp],['crit',p.crit.toFixed(1)+'%'],['critd',Math.round(p.critd)+'%'],['spd',p.spd.toFixed(1)],['eva',p.eva.toFixed(1)+'%'],['life',p.life.toFixed(1)+'%']].map(([k,v])=>'<div data-stt="'+k+'"><span>'+(k==='mp'?C.res:STN[k])+'</span><b>'+v+'</b></div>').join('')+'</div>';
 const sets=Object.keys(SETS).filter(k=>setCount(p,k)>=2);if(sets.length)st+='<div class="ok">'+sets.map(k=>SETS[k].n+' ('+setCount(p,k)+'/4)').join(', ')+'</div>';
 $('stats').innerHTML=st;
 const tab=G.invTab||'bag';$('tabBag').classList.toggle('on',tab==='bag');$('tabMat').classList.toggle('on',tab==='mat');
 if(tab==='bag'){let b='';for(let i=0;i<bagMax(p);i++){const it=p.bag[i];b+=it?itemCell(it,'sel:'+it.id).replace('class="cell','class="cell'+(G.selItem&&G.selItem.id===it.id?' sel':'')):'<div class="cell empty"></div>'}$('bag').innerHTML=b;$('bag').className='bag'}
 else{const ks=Object.keys(p.mats).filter(k=>p.mats[k]>0).sort();$('bag').className='bag mats';$('bag').innerHTML=ks.length?ks.map(k=>'<div class="mrow">'+icoHTML(matIcon(k),28)+'<span>'+k+'</span><b>×'+p.mats[k]+'</b></div>').join(''):'<p class="mt">Henüz malzemen yok. Yaratıklar kürk, diş, kristal gibi malzemeler düşürür; görevler ve demirci bunları ister.</p>'}
 const s=G.selItem;let it=null;if(s){it=s.where==='eq'?p.eq[s.slot]:p.bag.find(x=>x.id===s.id)}
 $('detail').innerHTML=it?itemTipHTML(it)+'<div class="acts">'+(s.where==='bag'?'<button class="btn sm" data-act="equip:'+it.id+'"'+(canUse(it,p)?'':' disabled')+'>Kuşan</button><button class="btn sm ghost" data-act="sellbag:'+it.id+'">Sat (+'+fmtN(sellPrice(it))+')</button>':'<button class="btn sm ghost" data-act="unequip:'+it.slot+'">Çıkar</button>')+'</div>':'<p class="mt">Bir eşyaya tıkla. Yeşil <b class="up">+N</b> = kuşandığından iyi, kırmızı = kötü.</p>';
 $('potline').innerHTML=['hp','mp','cure','rev','elixir'].map(k=>'<span>'+icoHTML(POTICON[k],22)+'×'+p.pot[k]+'</span>').join('')+'<span class="gold">'+fmtN(p.gold)+' altın</span><button class="btn sm ghost" data-act="sortbag">Sırala</button><button class="btn sm ghost" data-act="sellall:0">Sıradanları Sat</button>';
 drawPreview();
}
/* ---- Av işaretleri: nadir, goblin, sunak, tüccar ---- */
function hunts(){const L=[];if(!G.p||G.scene!=='play'&&G.scene!=='battle')return L;
 for(const e of G.enemies){if(e.dead)continue;if(e.d.rare)L.push({k:'rare',x:e.x,y:e.y,n:e.d.n.split(',')[0],c:'#d8a0ff',ic:'★'});else if(e.evt)L.push({k:'gob',x:e.x,y:e.y,n:'Hazine Goblini',c:'#ffd24a',ic:'◉',t:G.evtGob&&G.evtGob.e===e?G.evtGob.t:null});else if(e.d.wb&&e.seen)L.push({k:'wb',x:e.x,y:e.y,n:e.d.n.split(',')[0],c:'#ff5a5a',ic:'☠'})}
 if(G.inv)L.push({k:'inv',x:G.inv.x,y:G.inv.y,n:'İstila: '+G.inv.rn+' ('+G.inv.kills+'/'+G.inv.need+(G.inv.cmd?' · KOMUTAN':'')+')',c:'#ff5a4a',ic:'⚔',t:G.inv.t});
 for(const ev of G.events)if(ev.t>0&&!ev.pzo&&ev.k!=='mush'){const E9=typeof EVN!=='undefined'&&EVN[ev.k];L.push({k:ev.k,x:ev.x,y:ev.y,n:E9?E9[0].slice(2):ev.k==='shrine'?ev.S[0]:'Gezgin Tüccar',c:E9?E9[1]:ev.k==='shrine'?ev.S[3]:'#6cd06c',ic:E9?E9[0][0]:ev.k==='shrine'?'✦':'⚖',t:ev.t})};return L}
const ARW=['→','↘','↓','↙','←','↖','↑','↗'];
function renderHunt(){const el=$('hunt');if(!el)return;const L=G.scene==='play'?hunts():[];if(!L.length){if(el.innerHTML)el.innerHTML='';el.hidden=true;return}el.hidden=false;const P=G.p;
 el.innerHTML=L.map(h=>{const dx=h.x-P.x,dy=h.y-P.y,d=Math.hypot(dx,dy),o=Math.round(Math.atan2(dy,dx)/(Math.PI/4));return '<div class="hn" data-act="map" style="--hc:'+h.c+'"><b>'+h.ic+'</b><span>'+h.n+'</span><em>'+ARW[(o+8)%8]+' '+Math.round(d/32)+' m'+(h.t!=null?' · '+Math.ceil(h.t)+' sn':'')+'</em></div>'}).join('')}
/* ---- Takım ---- */
function renderTeam(){
 const p=G.p,tab=G.teamTab||'col',sl=allySlots(p);
 let h='<div class="tabs"><button class="tab'+(tab==='col'?' on':'')+'" data-act="teamtab:col">Yoldaşlar ('+Object.keys(p.allies).length+')</button><button class="tab'+(tab==='pull'?' on':'')+'" data-act="teamtab:pull">★ Yıldız Sunağı</button></div>';
 if(tab==='pull')h+=pullHTML();
 else if(tab==='spirit'){h+='<div class="teamgrid">';if(!p.summons.length)h+='<p class="mt">Boss görevlerini tamamladıkça Ruh Taşları kazanırsın. Savaşta 30 kaynakla bir kez çağırabilirsin.</p>';
  p.summons.forEach(id=>{const S2=SUMMON[id];h+='<div class="tcard"><div><h6 style="color:'+S2.c+'">'+S2.n+'</h6><p class="mt">'+S2.d+'</p></div></div>'});h+='</div>'}
 else{
  h+='<p class="mt">Savaşa en fazla <b>'+sl+'</b> yoldaş alabilirsin'+(sl<3?' (Sv '+(sl<2?30:55)+'\'te yeni yuva açılır)':'')+'. Seçili: <b>'+p.team.length+'/'+sl+'</b>. Kopyalarla yoldaşlarını yükselt: her ✦ +%7 güç.'+(p.lvl<GLVL?' <b class="bad">Çağrılmış yoldaşlar Sv '+GLVL+'\'ten itibaren savaşa katılır.</b>':'')+'</p>';
  const f=G.teamF||0;h+='<div class="tabs sm">'+[[0,'Tümü'],[3,'3★'],[4,'4★'],[5,'5★'],[6,'6★']].map(([k,n])=>'<button class="tab'+(f===k?' on':'')+'" data-act="teamf:'+k+'">'+n+'</button>').join('')+'</div><div class="teamgrid">';
  const ids=Object.keys(p.allies).filter(id=>!f||(ALLY[id].rar||4)===f).sort((a,b)=>(p.team.includes(b)-p.team.includes(a))||((ALLY[b].rar||4)-(ALLY[a].rar||4))||((p.allies[b].asc||0)-(p.allies[a].asc||0)));
  if(!ids.length)h+='<p class="mt">Henüz yoldaşın yok. Yıldız Sunağı\'nda çağırma yap veya kamplarda yeşil isimli karakterleri ara.</p>';
  ids.forEach(id=>{const A=ALLY[id],on=p.team.includes(id),s=allyStats(id,p.lvl),a=p.allies[id],asc=a.asc||0,r=A.rar||4,c=ascCost(id,asc,p);
   h+='<div class="tcard g'+(on?' on':'')+'" style="--gc:'+GSTAR[r].c+'"><canvas class="tface" width="64" height="64" data-ally="'+id+'"></canvas><div><h6 style="color:'+GSTAR[r].c+'">'+A.n+'</h6><div>'+starsHTML(id,a)+(A.title?' <small class="mt">'+A.title+'</small>':'')+'</div><p class="mt">'+A.role+(A.el?' · <span style="color:'+GEL[A.el][1]+'">'+GEL[A.el][0]+'</span>':'')+' · Can '+Math.round(a.hp)+'/'+s.maxHp+' · Saldırı '+s.atk+'</p><p class="sks">'+A.sk.map(k=>'<span class="'+(k.lv<=p.lvl?'':'lock')+'" title="'+esc(k.d||'')+'">'+k.n+(k.lv>p.lvl?' (Sv'+k.lv+')':'')+'</span>').join('')+'</p>'+
    '<div class="tbtns"><button class="btn sm'+(on?' gold':'')+'" data-act="team:'+id+'">'+(on?'Takımdan Çıkar':'Takıma Al')+'</button>'+(A.gacha?(asc>=GMAXASC?'<span class="ok">✦ Azami</span>':'<button class="btn sm" data-act="gasc:'+id+'"'+((a.cp||0)<c.cp||p.gold<c.gold?' disabled':'')+'>Yükselt ✦'+(asc+1)+' <small>'+(a.cp||0)+'/'+c.cp+' kopya · '+fmtN(c.gold)+'</small></button>'):'')+'</div></div></div>'});
  h+='</div>'}
 $('teamBody').innerHTML=h;paintFaces($('teamBody'));
}
/* ---- Dünya ---- */
function nearWay(){const W=G.W,p=G.p;return W&&W.way&&Math.hypot(p.x-W.way.x,p.y-W.way.y)<120}
function renderWorld(){
 const p=G.p,ok=nearWay();
 let h='<p class="mt">'+(ok?'Işınlanma Kapısı\'nın yanındasın: daha önce ziyaret ettiğin bölgelerin taşlarına ışınlanabilirsin.':'Bölgeler arası ışınlanma sadece kamptaki <b>Işınlanma Kapısı</b>\'ndan yapılır. Ya da geçitlerden yürüyerek git.')+'</p><div class="wgrid">';
 ZONES.forEach((Z,i)=>{const vis=p.visited.includes(i),bk=p.bossK[i];h+='<div class="wcard t_'+Z.theme+(i===G.zi?' here':'')+(vis?'':' locked')+'"><b>'+(vis?Z.name:'???')+'</b><small>Sv '+Z.lv[0]+'-'+Z.lv[1]+'</small>'+(vis?'<small class="mt">'+Z.lore+'</small>':'')+(bk?'<small class="ok">✓ '+EN[Z.boss].n.split(',')[0]+'</small>':'')+(vis&&i!==G.zi?'<button class="btn sm" data-act="warp:'+i+'"'+(ok?'':' disabled')+'>Işınlan</button>':'')+'</div>'});
 $('worldBody').innerHTML=h+'</div>';
}
/* ---- HUD ---- */
function updHUD(){
 const p=G.p,C=CLS[p.cls];
 setT('pname',p.name);setT('plvl',String(p.lvl));setH('pcls','<span style="color:'+C.col+'">'+C.name+'</span>'+(p.sub?' · <span style="color:'+SUB[p.sub].col+'">'+SUB[p.sub].n+'</span>':''));
 setW('hpf',p.hp/p.maxHp*100);setT('hpt',fmtN(Math.ceil(p.hp))+' / '+fmtN(p.maxHp));
 setW('mpf',p.mp/p.maxMp*100);setT('mpt',C.res+' '+fmtN(Math.floor(p.mp))+' / '+fmtN(p.maxMp));
 setW('xpf',p.lvl>=MAXLV?100:p.xp/need(p.lvl)*100);setT('xpt',p.lvl>=MAXLV?'MAKS':'Sv '+p.lvl+' · '+fmtN(p.xp)+' / '+fmtN(need(p.lvl))+' TP ('+(p.xp/need(p.lvl)*100).toFixed(1)+'%)');
 setT('gold','◉ '+fmtN(p.gold));setT('pmats','⬢ '+(p.mats['Güçlendirme Taşı']||0)+' taş');
 const brk=SLOTS.filter(s=>p.eq[s]&&p.eq[s].dur<p.eq[s].mdur*.2).length;setH('pdur',brk?'<b class="dn">⚠ '+brk+' eşya aşınmış</b>':'');
 setT('zl',G.Z.name);setT('zlv','Sv '+G.Z.lv[0]+' – '+G.Z.lv[1]+' · Bölge '+(G.zi+1)+'/'+ZONES.length);
 
 setT('ptsb',p.pts>0?'+'+p.pts:'');$('ptsb').hidden=p.pts<=0;
 const ev=(nearWay()?'<span class="ok">Işınlanma Kapısı</span>':'');setH('evt',ev);
 $('pf').classList.toggle('low',p.hp<p.maxHp*.3);
 if(!G.fogT||G.t-G.fogT>.5){G.fogT=G.t;fogReveal();renderHunt();hudClock();if($('pMap').classList.contains('open')&&(G.mapTab||'zone')==='zone')drawZoneMap()}
}
/* ---- Savaş arayüzü ---- */
const MAPUI=['hud'];
function setBattleUI(on){MAPUI.forEach(id=>$(id).hidden=on);$('bt').hidden=!on;$('banner').hidden=on;if(on)$('toasts').innerHTML='';$('toasts').classList.toggle('inb',on);if(!on){$('btCmd').innerHTML='';$('btHint').hidden=true}}
function updBattleUI(){
 const bt=G.bt;if(!bt)return;
 bt.heroes.forEach((u,i)=>{const el=$('hc'+i);if(!el)return;const b=el.querySelectorAll('.bar');
  b[0].firstChild.style.width=(u.hp/u.maxHp*100)+'%';b[0].lastChild.textContent=fmtN(Math.ceil(u.hp))+' / '+fmtN(u.maxHp);b[1].firstChild.style.width=(u.mp/u.maxMp*100)+'%';b[1].lastChild.textContent=fmtN(Math.floor(u.mp))+' / '+fmtN(u.maxMp);
  el.classList.toggle('act',bt.active===u);el.classList.toggle('ko',!u.alive);el.classList.toggle('low',u.alive&&u.hp<u.maxHp*.3);
  const s=Object.keys(u.st).map(k=>'<em style="background:'+ST[k].c+'">'+ST[k].n+(k==='focus'&&u.fstk?' ×'+u.fstk:' '+u.st[k])+'</em>').join('')+(u.guard?'<em style="background:#6aa8ff">Savunma</em>':'');const hs=el.querySelector('.hcs');if(hs._s!==s){hs._s=s;hs.innerHTML=s}});
 $('limF').style.width=bt.limit+'%';$('limBox').classList.toggle('full',bt.limit>=100);
 const lg=$('btLog');if(bt.msgT>0&&bt.msg){lg.hidden=false;if(lg._m!==bt.msg){lg._m=bt.msg;lg.textContent=bt.msg}}else lg.hidden=true;
 const ord=bt.order.slice(0,10),key=(bt.active?bt.active.name:'')+'|'+ord.map(u=>u.name+u.alive).join(',');
 if($('btOrder')._k!==key){$('btOrder')._k=key;$('btOrder').innerHTML='<b>SIRA</b>'+(bt.active?'<span class="ochip now '+bt.active.side+'">'+bt.active.name.slice(0,12)+'</span>':'')+ord.map(u=>'<span class="ochip '+u.side+'">'+u.name.slice(0,12)+'</span>').join('')}
 const inf=$('btInfo'),h=bt.hover;
 if(h&&h.alive){let s='<b>'+h.name+'</b> · Sv '+h.lvl+'<br>Can '+fmtN(Math.ceil(h.hp))+' / '+fmtN(h.maxHp);if(h.side==='e'){const known=foeKnown(h);s+='<br>Zayıf: '+(known?(h.weak.map(elPill).join(' ')||'yok'):'? (Analiz et ya da bir kez yen)')+'<br>Dirençli: '+(known?(h.res.map(elPill).join(' ')||'yok'):'?')+(h.charging?'<br><b class="dn">Güç topluyor! Savun!</b>':'')}
  if(h.side==='e'){if(h.shd>0)s+='<br><span style="color:#8ac8ff">🛡 Kalkan '+fmtN(h.shd)+' / '+fmtN(h.shdMax)+'</span>';for(const m of (h.mech||[]))s+='<br><span style="color:'+MECH[m].c+'">'+MECH[m].ic+' <b>'+MECH[m].n+'</b>: '+MECH[m].d+'</span>';if(h.aff)s+='<br><span style="color:#ffd34d">Elit: '+affName(h.aff)+'</span>'}
  inf.hidden=false;if(inf._s!==s){inf._s=s;inf.innerHTML=s}}else inf.hidden=true;
 // yetenek tahminleri hedefe göre güncellensin
 if(bt.pending&&G.menuMode==='skills'&&!bt.targeting&&!$('btCmd').hidden){const t=estTarget();const k=t?t.uid||(t.uid=Math.random()):'n';if(G.estK!==k){G.estK=k;showMenu('skills')}}
}
const foeKnown=f=>{const k=G.p.bes[f.type];return (k&&(k.k>=1||k.sc))||f.scanned};
function estTarget(){const bt=G.bt,h=bt.hover;if(h&&h.side==='e'&&h.alive)return h;return bt.foes.find(f=>f.alive)}
function estDmg(u,s,t){if(!t||!s.pow)return null;const el=s.el==='rand'?null:(s.el||u.attEl||'phys'),L=Math.max(u.lvl,t.lvl);
 const A=u.atk*(u.st.atkup?1.35:1)*(u.st.atkdn?.7:1),D=t.def*(t.st.defup?1.4:1)*(t.st.defdn?.65:1);let m=(u.st.focus&&u.fstk?1+.4*u.fstk:1)*(u.st.aoeup&&s.tgt==='all'?1.6:1),mark='';
 if(el&&foeKnown(t)){if(t.imm.includes(el)){m=0;mark='imm'}else if(t.weak.includes(el)){m=1.6;mark='weak'}else if(t.res.includes(el)){m=.5;mark='res'}}else if(el&&el!=='phys')mark='?';
 const pv=u.pv||{};let cmb='';if(s.bonus&&t.st[s.bonus[0]]){m*=s.bonus[1];cmb='KOMBO'}if(s.det&&t.st[s.det[0]]){m*=1+s.det[1]*t.st[s.det[0]];cmb='PATLAT'}if(s.exec&&t.hp/t.maxHp<s.exec*(1+(pv.exP||0))){m*=2;cmb='İNFAZ'}
 if(pv.el&&pv.el[el])m*=1+pv.el[el];if(pv.low&&u.hp<u.maxHp*.35)m*=1+pv.low;if(pv.boss&&t.boss)m*=1+pv.boss;const D2=D*(1-Math.min(.85,(s.pierce||0)+(pv.pierce||0)+(u.st.pen?.45:0)));
 const d=Math.round(s.pow*A*dmgFactor(D2,L)*m)*(s.hits||1);return{d,mark,el:el||'phys',cmb}}
function estHTML(e,all){if(!e)return '';const c=EL[e.el]?EL[e.el].c:'#fff';const ic={weak:'<i class="mk w" title="Zayıf">▲</i>',res:'<i class="mk r" title="Dirençli">▼</i>',imm:'<i class="mk x" title="Bağışık">⛔</i>','?':'<i class="mk q" title="Bilinmiyor">?</i>'}[e.mark]||'';
 return '<em class="est" style="color:'+c+';text-shadow:0 0 6px '+c+'">'+(e.cmb?'<b class="cmbt">'+e.cmb+'!</b> ':'')+'≈'+fmtN(e.d)+(all?'<small>×her</small>':'')+ic+'</em>'}
function hideMenu(){$('btCmd').hidden=true;$('btCmd').innerHTML='';G.menuMode=null}
function recentKey(u){return u.isP?'P':(u.aid||u.id||u.name)}
function pushRecent(u,s){const p=G.p;p.recent=p.recent||{};const k=recentKey(u),L=(p.recent[k]||[]).filter(x=>x!==s.id);L.unshift(s.id);p.recent[k]=L.slice(0,4)}
function onBtAct(a){
 const bt=G.bt;if(!bt||!bt.pending)return;const u=bt.pending.u;blip(520);
 const [k,v]=a.split(':');const foes=()=>bt.foes.filter(f=>f.alive);
 if(k==='back'){showMenu('main');return}
 if(k==='skills'||k==='items'||k==='summons'){showMenu(k);return}
 if(k==='guard'){done({kind:'guard'});return}
 if(k==='flee'){done({kind:'flee'});return}
 if(k==='limit'){done({kind:'limit'});return}
 if(k==='attack'){if(foes().length===1){done({kind:'attack',target:foes()[0]});return}askTarget('foe','Kime saldıracaksın?',t=>done({kind:'attack',target:t}));return}
 if(k==='sk'){const s=u.skills[+v];if(!s)return;if(cdLeft(u,s)){setMsg(s.n+' bekliyor: '+cdLeft(u,s)+' tur');return}if(u.mp<s.cost){setMsg('Yeterli '+(u.res_n||'mana')+' yok');return}pushRecent(u,s);
  if(s.tgt==='one'){const f=foes();if(f.length===1){done({kind:'skill',skill:s,target:f[0]});return}askTarget('foe',s.n+' — hedefini seç',t=>done({kind:'skill',skill:s,target:t}))}
  else if(s.tgt==='ally'){const hs=bt.heroes.filter(h=>h.alive);if(hs.length===1){done({kind:'skill',skill:s,target:hs[0]});return}askTarget('hero',s.n+' — kime uygulanacak?',t=>done({kind:'skill',skill:s,target:t}))}
  else if(s.tgt==='dead'){if(!bt.heroes.some(h=>!h.alive)){setMsg('Düşen dost yok');return}askTarget('dead',s.n+' — kimi dirilteceksin?',t=>done({kind:'skill',skill:s,target:t}))}
  else done({kind:'skill',skill:s});return}
 if(k==='it'){if(v==='elixir'){done({kind:'item',item:'elixir',target:u});return}if(v==='rev'){if(!bt.heroes.some(h=>!h.alive)){setMsg('Düşen dost yok');return}askTarget('dead','Kimi dirilteceksin?',t=>done({kind:'item',item:'rev',target:t}));return}{const hs=bt.heroes.filter(h=>h.alive);if(hs.length===1){done({kind:'item',item:v,target:hs[0]});return}}askTarget('hero',POTN[v]+' — kime vereceksin?',t=>done({kind:'item',item:v,target:t}));return}
 if(k==='sm'){done({kind:'summon',summon:v});return}
}
/* ---- Zafer ekranı ---- */
function showVictory(o){
 const p=G.p;G.vicDrops=o.drops;
 let h='<div class="vrow">Tecrübe <b class="xpc">+'+fmtN(o.xp)+'</b> · Altın <b class="gold">+'+fmtN(o.gold)+'</b></div>';
 if(o.lv>o.lv0){h+='<div class="vlvl">SEVİYE ATLADIN! Sv '+o.lv+'</div>';const ns=classSkills(p).filter(s=>s.lv>o.lv0&&s.lv<=o.lv).map(s=>s.n);if(ns.length)h+='<div class="vrow">Yetenek Ağacı\'nda yeni yetenek: <b>'+ns.join(', ')+'</b></div>';if(allySlots({lvl:o.lv})>allySlots({lvl:o.lv0}))h+='<div class="vrow ok">Yeni yoldaş yuvası açıldı!</div>'}
 if(o.drops.length){h+='<div class="loot">'+o.drops.map((it,i)=>'<div class="lcard r'+it.rar+'" style="animation-delay:'+(.25+i*.35)+'s" data-tip="'+it.id+'">'+itemCell(it,'x')+'<b style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</b><small>'+RAR[it.rar].n+' '+SLOTN[it.slot]+(canUse(it,p)?'':' · <span class="dn">'+CLS[it.cls].name+'</span>')+'</small></div>').join('')+'</div>'}
 const mk=Object.keys(o.mats||{});if(mk.length)h+='<div class="vmats">'+mk.map(k=>'<span>'+icoHTML(matIcon(k),24)+' '+k+' ×'+o.mats[k]+'</span>').join('')+'</div>';
 o.pots.forEach(x=>h+='<div class="vrow mt">+1 '+x+'</div>');
 if(o.wear)h+='<div class="vrow mt">Ekipman aşındı'+(o.wear.length?': <span class="dn">'+o.wear.join(', ')+' kırılmak üzere!</span>':'')+'</div>';
 for(const id in o.seen){const q=QS[id],s=p.q[id];if(!q||!s)continue;h+='<div class="vrow mt">'+q.t+': '+Math.min(s.n,q.n)+'/'+q.n+(s.n>=q.n?' <span class="ok">(teslim et)</span>':'')+'</div>'}
 $('vicBody').innerHTML=h;$('pVic').classList.add('open');
 const best=o.drops.reduce((m,it)=>Math.max(m,it.rar),-1);if(best>=4){setTimeout(()=>sfx('fanfare-epic'),400);$('pVic').classList.add('epic')}else $('pVic').classList.remove('epic');
 if(o.lv>o.lv0)setTimeout(()=>sfx('fanfare-short'),150);
 for(const it of o.drops)if(it.rar>=3)feed('<b style="color:'+RAR[it.rar].c+'">'+RAR[it.rar].n+':</b> '+esc(it.name),1);
}
function paintFaces(root){root.querySelectorAll('canvas[data-ally]').forEach(cn=>{const A=ALLY[cn.dataset.ally];if(!A)return;const ch=charSprite(A.look);preloadLook(A.look).then(()=>{const f=charFaceCanvas(ch,cn.width);if(f){const g=cn.getContext('2d');g.clearRect(0,0,cn.width,cn.height);g.drawImage(f,0,0)}})})}
/* ---- Bölge haritası (M) ---- */
const FOGC=128;
function fogGet(){const p=G.p;p.fog=p.fog||{};const n=Math.ceil(WZ.w/FOGC)*Math.ceil(WZ.h/FOGC);let f=p.fog[G.zi];if(!f||f.length!==n)f=p.fog[G.zi]='0'.repeat(n);return f}
function fogReveal(){const p=G.p,fw=Math.ceil(WZ.w/FOGC),fh=Math.ceil(WZ.h/FOGC);let f=fogGet().split(''),ch=false;const R=6;const cx=Math.floor(p.x/FOGC),cy=Math.floor(p.y/FOGC);
 for(let j=cy-R;j<=cy+R;j++)for(let i=cx-R;i<=cx+R;i++){if(i<0||j<0||i>=fw||j>=fh)continue;if((i-cx)*(i-cx)+(j-cy)*(j-cy)>R*R)continue;const k=i+j*fw;if(f[k]!=='1'){f[k]='1';ch=true}}if(ch)p.fog[G.zi]=f.join('')}
function renderMap(){
 const tab=G.mapTab||'zone';$('mtZone').classList.toggle('on',tab==='zone');$('mtWorld').classList.toggle('on',tab==='world');$('mapBody').hidden=tab!=='zone';$('worldList').hidden=tab!=='world';
 if(tab==='world'){renderWorldList();return}
 drawZoneMap();
 const p=G.p,W=G.W,Z=G.Z;let h='<h4>'+Z.name+' <small class="mt">Sv '+Z.lv[0]+'-'+Z.lv[1]+'</small></h4><p class="mt">'+Z.lore+'</p>';
 const bk=p.bossK[G.zi];h+='<div class="mrow2"><b class="dn">☠ '+EN[Z.boss].n+'</b><small>Sv '+Z.bossLv+(bk?' · <span class="ok">yenildi ×'+bk+'</span>':'')+'</small></div>';
 for(const q of G.portals){const lock=q.dir==='next'&&!bk,Zt=ZONES[q.to];h+='<div class="mrow2"><b style="color:'+(lock?'#ff8a7a':'#9ad0ff')+'">'+(q.dir==='next'?'→ ':'← ')+Zt.name+'</b><small>Sv '+Zt.lv[0]+'-'+Zt.lv[1]+(lock?' · mühürlü (bossu yen)':'')+'</small></div>'}
 h+='<h5>Bölgeler</h5>';const seen=fogGet();const fw=Math.ceil(WZ.w/FOGC);
 for(const r of W.regions){if(r.type==='camp')continue;const k=Math.floor(r.x/FOGC)+Math.floor(r.y/FOGC)*fw,known=seen[k]==='1';h+='<div class="mrow2"><span>'+(known?r.name:'???')+'</span><small class="mt">'+(known?({den:'yaratık ini',ruins:'harabe',grave:'mezarlık',lake:'göl',forest:'orman',rocky:'kayalık',pit:'uçurum',farm:'çiftlik',meadow:'çayır',lair:'boss ini',oasis:'vaha',dunes:'kumul',grove:'koru'}[r.type]||''):'keşfedilmedi')+'</small></div>'}
 const qs=Object.keys(p.q).filter(id=>QS[id].z===G.zi);if(qs.length)h+='<h5>Bu bölgedeki görevlerin</h5>'+qs.map(id=>'<div class="mrow2"><span>'+QS[id].t+'</span><small>'+Math.min(p.q[id].n,QS[id].n)+'/'+QS[id].n+'</small></div>').join('');
 const left=G.chests.filter(c=>!p.opened.includes(c.id)).length,pzL=G.W.puz||[];
  {const fbs=(G.Z.fbs||[]);if(fbs.length){h+='<h5>Saha Bossları</h5><div class="habl">';for(const f of fbs){const d=EN[f.key],al=G.enemies.some(e=>e.type===f.key);h+='<div class="hab"><b style="color:'+(al?'#ffa040':'#7a7060')+'">☠ '+d.n.split(',')[0]+'</b><small>Sv '+f.lv+' · '+(al?d.n.split(', ')[1]:'yeniden doğuyor...')+'</small></div>'}h+='</div>'}}
  {const seen={};h+='<h5>Yaratık Alanları</h5><div class="habl">';for(const hb of (G.W.hab||[])){const d=EN[hb.type],k=hb.type;if(!seen[k])seen[k]={d,lv:[hb.lv[0],hb.lv[1]],r:[]};const S=seen[k];S.lv=[Math.min(S.lv[0],hb.lv[0]),Math.max(S.lv[1],hb.lv[1])];if(hb.rn)S.r.push(hb.rn);if(hb.sub){if(!seen[hb.sub])seen[hb.sub]={d:EN[hb.sub],lv:[hb.lv[0],hb.lv[1]],r:[]};if(hb.rn)seen[hb.sub].r.push(hb.rn)}}
   for(const k in seen){const S=seen[k],df=S.lv[0]-p.lvl;h+='<div class="hab"><b style="color:'+(df>=3?'#ff6a5a':df>=1?'#ffa040':df>=-2?'#e6dc5a':'#9ac89a')+'">'+S.d.n.split(',')[0]+'</b><small>Sv '+S.lv[0]+'–'+S.lv[1]+(S.r.length?' · '+S.r.slice(0,2).join(', '):'')+'</small></div>'}h+='</div>'}
  h+='<p class="mt">◈ Manzara: '+(G.vistas||[]).filter(v=>p.vistas&&p.vistas[v.id]).length+' / '+(G.vistas||[]).length+'</p><p class="mt">Kadim Mühür: '+pzL.filter(z=>p.puz&&p.puz[z.id]).length+' / '+pzL.length+' çözüldü · Açılmamış sandık: '+left+'</p>';
 h+='<div class="legend"><span><i style="background:#ffd24a"></i>Kamp</span><span><i style="background:#9cf0ff"></i>Işınlanma Kapısı</span><span><i style="background:#ff5040"></i>Boss</span><span><i style="background:#c89cff"></i>❖ Kadim Mühür</span><span><i style="background:#c8d8ff"></i>Maden</span><span><i style="background:#7be07b"></i>Ot</span><span><i style="background:#e0b070"></i>Odun</span><span><i style="background:#d8a0ff"></i>Nadir</span><span><i style="background:#f1cf62;border-radius:0"></i>Sandık</span><span><i style="background:#ffa030"></i>Elit</span></div>';
 setH('mapSide',h);
}
function zmapXf(){const cv=$('zmap'),s=Math.min(cv.width/WZ.w,cv.height/WZ.h);return{s,ox:(cv.width-WZ.w*s)/2,oy:(cv.height-WZ.h*s)/2}}
function drawZoneMap(){
 const cv=$('zmap'),c=cv.getContext('2d'),W=G.W,p=G.p,{s,ox,oy}=zmapXf(),m=(x,y)=>[ox+x*s,oy+y*s];
 c.fillStyle='#120c06';c.fillRect(0,0,cv.width,cv.height);c.imageSmoothingEnabled=false;c.drawImage(W.mini,ox,oy,WZ.w*s,WZ.h*s);
 c.fillStyle='rgba(20,26,44,.12)';c.fillRect(ox,oy,WZ.w*s,WZ.h*s);
 // yollar
 c.lineJoin='round';c.lineCap='round';for(const [col,lw] of [['rgba(30,18,8,.55)',5],['#c9a56a',2.2]]){c.strokeStyle=col;c.lineWidth=lw;for(const r of W.routes){c.beginPath();r.forEach((q,i)=>{const a=m(q.x,q.y);if(i)c.lineTo(a[0],a[1]);else c.moveTo(a[0],a[1])});c.stroke()}}
 // sis
 const f=fogGet(),fw=Math.ceil(WZ.w/FOGC),fh=Math.ceil(WZ.h/FOGC);{const fc=mk(fw,fh),fx=fc.getContext('2d'),id=fx.createImageData(fw,fh);for(let k=0;k<fw*fh;k++){id.data[k*4]=58;id.data[k*4+1]=46;id.data[k*4+2]=30;id.data[k*4+3]=f[k]==='1'?0:238}fx.putImageData(id,0,0);const FW=Math.round(fw*FOGC*s),FH=Math.round(fh*FOGC*s),big=mk(FW,FH),bg=big.getContext('2d');bg.imageSmoothingEnabled=true;bg.imageSmoothingQuality='high';bg.drawImage(fc,0,0,FW,FH);bg.globalCompositeOperation='source-atop';bg.strokeStyle='rgba(110,88,56,.35)';bg.lineWidth=1;for(let d=-FH;d<FW;d+=7){bg.beginPath();bg.moveTo(d,0);bg.lineTo(d+FH,FH);bg.stroke()}const gr=bg.createRadialGradient(FW/2,FH/2,FH*.2,FW/2,FH/2,FW*.7);gr.addColorStop(0,'rgba(90,70,40,0)');gr.addColorStop(1,'rgba(20,14,8,.5)');bg.fillStyle=gr;bg.fillRect(0,0,FW,FH);c.drawImage(big,ox,oy);c.imageSmoothingEnabled=false}
 const known=(x,y)=>f[Math.floor(x/FOGC)+Math.floor(y/FOGC)*fw]==='1';
 const lab=(t,x,y,col,sz)=>{c.font='bold '+Math.round((sz||12)*1.05)+'px "Alegreya Sans",sans-serif';c.textAlign='center';c.lineJoin='round';c.lineWidth=4;c.strokeStyle='rgba(8,10,16,.95)';c.strokeText(t,x,y);c.fillStyle=col;c.fillText(t,x,y)};
 // yaratık yaşam alanları
 for(const h of (W.hab||[])){const a=m(h.x,h.y),R0=h.r*s,d=EN[h.type],df=h.lv[0]-p.lvl,col=df>=3?'255,70,60':df>=1?'255,160,60':df>=-2?'230,220,90':'150,200,150';
  c.fillStyle='rgba('+col+',.07)';c.beginPath();c.arc(a[0],a[1],R0,0,TAU);c.fill();
  c.save();c.fillStyle='#07090f';c.fillRect(a[0]-19,a[1]-19,38,38);c.fillStyle='#151b2b';c.fillRect(a[0]-17,a[1]-17,34,34);c.fillStyle='rgb('+col+')';c.fillRect(a[0]-17,a[1]-17,34,2);c.beginPath();c.rect(a[0]-17,a[1]-17,34,34);c.clip();
  try{const sc=Math.min(1.2,30/monH(d,1));drawMon(c,d,a[0],a[1]+15,sc,1,{t:0})}catch(e){}c.restore();
  lab(d.n.split(',')[0],a[0],a[1]+33,'rgb('+col+')',12);lab('Sv '+h.lv[0]+(h.lv[1]>h.lv[0]?'–'+h.lv[1]:''),a[0],a[1]+46,'#e8dcc0',11);}
 // bölge adları
 for(const r of W.regions){if(r.type==='camp'||!known(r.x,r.y))continue;const hh=(W.hab||[]).find(h=>h.rn===r.name);const a=m(r.x,r.y);if(hh)a[1]=m(hh.x,hh.y)[1]-hh.r*s+4;c.font='700 15px "Cinzel",serif';c.textAlign='center';c.lineJoin='round';c.lineWidth=5;c.strokeStyle='rgba(8,10,16,.9)';c.strokeText(r.name,a[0],a[1]-16);c.fillStyle=r.type==='lair'?'#ff9a8a':'#f6e2b0';c.fillText(r.name,a[0],a[1]-16)}
 for(const P of W.pois||[]){if(!known(P.x,P.y))continue;const a=m(P.x,P.y);lab({ruins:'⌂',graves:'✝',ring:'◎',farm:'❦',bones:'☠'}[P.kind]||'•',a[0],a[1]+16,'#e8d8b0',13)}
 // kamp, taş, portallar, boss
 let a=m(W.camp.x,W.camp.y);c.fillStyle='#ffd24a';c.beginPath();c.arc(a[0],a[1],7,0,TAU);c.fill();c.strokeStyle='#000';c.lineWidth=2;c.stroke();lab(W.camp.name||'Şehir',a[0],a[1]-12,'#ffe38a',13);for(const v of (W.towns||[])){const b=m(v.x,v.y);c.fillStyle='#e8c48a';c.fillRect(b[0]-5,b[1]-5,10,10);c.strokeStyle='#000';c.lineWidth=2;c.strokeRect(b[0]-5,b[1]-5,10,10);lab(v.name,b[0],b[1]-11,'#f0dca8',12)}if(G.car){const b=m(G.car.x,G.car.y);c.fillStyle='#ffb04a';c.beginPath();c.arc(b[0],b[1],5,0,TAU);c.fill();lab('Kervan',b[0],b[1]-9,'#ffb04a',11)}
 if(G.npcs.some(n=>n.quests&&n.quests.some(qAvail))){lab('!',a[0]+12,a[1]+4,'#ffd34d',16)}
 if(W.way){a=m(W.way.x,W.way.y);c.fillStyle='#9cf0ff';c.beginPath();c.moveTo(a[0],a[1]-7);c.lineTo(a[0]+5,a[1]);c.lineTo(a[0],a[1]+7);c.lineTo(a[0]-5,a[1]);c.fill()}
 for(const q of G.portals){a=m(q.x,q.y);const lock=q.dir==='next'&&!p.bossK[G.zi];c.fillStyle=lock?'#ff5a4a':'#7ab8ff';c.fillRect(a[0]-5,a[1]-5,10,10);lab((q.dir==='next'?'→ ':'← ')+ZONES[q.to].name,a[0]+(q.dir==='next'?-50:50),a[1]-10,lock?'#ff9a8a':'#bfe0ff',12)}
 for(const ch of G.chests)if(!p.opened.includes(ch.id)&&chSeen(ch)&&known(ch.x,ch.y)){a=m(ch.x,ch.y);c.fillStyle='#f1cf62';c.fillRect(a[0]-2.5,a[1]-2.5,5,5)}
 for(const e of G.enemies){if(e.d.fb){a=m(e.x,e.y);lab('☠',a[0],a[1]+6,'#ff8a30',17);lab(e.d.n.split(',')[0]+' Sv'+e.lvl,a[0],a[1]-11,'#ffb070',11);continue}if(!(e.boss||e.elite||e.d.rare))continue;if(!e.boss&&!known(e.x,e.y))continue;a=m(e.x,e.y);if(e.boss){lab('☠',a[0],a[1]+6,'#ff5040',20);lab(EN[e.type].n.split(',')[0]+' Sv'+e.lvl,a[0],a[1]-12,'#ff9a8a',12)}else if(e.d.rare){c.fillStyle='#d8a0ff';c.beginPath();c.arc(a[0],a[1],5+Math.sin(G.t*6)*1.5,0,TAU);c.fill()}else{c.fillStyle='#ffa030';c.beginPath();c.arc(a[0],a[1],3,0,TAU);c.fill()}}
 for(const z of (G.W.puz||[])){if(!known(z.x,z.y))continue;a=m(z.x,z.y);const dn=p.puz&&p.puz[z.id];lab('❖',a[0],a[1]+7,dn?'#6a6458':PZT[z.type].c,20);if(!dn)lab(PZT[z.type].n,a[0],a[1]-12,PZT[z.type].c,11)}
 for(const v of (G.vistas||[])){if(!known(v.x,v.y))continue;a=m(v.x,v.y);lab('◈',a[0],a[1]+6,p.vistas&&p.vistas[v.id]?'#6a6458':'#ffe08a',17)}
 for(const s of (G.fspots||[])){if(!known(s.px,s.py))continue;a=m(s.px,s.py);c.fillStyle='#07090f';c.fillRect(a[0]-4,a[1]-4,8,8);c.fillStyle='#bfe8ff';c.fillRect(a[0]-3,a[1]-3,6,6)}
 for(const n of (G.nodes||[])){if(!known(n.x,n.y)||n.cd>0)continue;a=m(n.x,n.y);c.fillStyle=NODEK[n.k].c;c.beginPath();c.arc(a[0],a[1],3.2,0,TAU);c.fill();c.strokeStyle='#000';c.lineWidth=1;c.stroke()}
 for(const h of hunts()){a=m(h.x,h.y);const pr=12+Math.sin(G.t*5)*4;c.strokeStyle=h.c;c.lineWidth=2.5;c.beginPath();c.arc(a[0],a[1],pr,0,TAU);c.stroke();c.globalAlpha=.25;c.fillStyle=h.c;c.beginPath();c.arc(a[0],a[1],pr+8,0,TAU);c.fill();c.globalAlpha=1;lab(h.ic,a[0],a[1]+6,h.c,20);lab(h.n,a[0],a[1]-20,h.c,13)}
 // oyuncu
 a=m(p.x,p.y);c.strokeStyle='rgba(255,255,255,'+(.4+Math.sin(G.t*5)*.3)+')';c.lineWidth=2;c.beginPath();c.arc(a[0],a[1],12,0,TAU);c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(a[0],a[1],5,0,TAU);c.fill();c.strokeStyle='#000';c.stroke();
 if(p.dest){const d=m(p.dest.x,p.dest.y);c.strokeStyle='#fff';c.setLineDash([3,3]);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(d[0],d[1]);c.stroke();c.setLineDash([])}
 // çerçeve
 {const g=c.createRadialGradient(cv.width/2,cv.height/2,cv.height*.35,cv.width/2,cv.height/2,cv.width*.62);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(6,8,14,.55)');c.fillStyle=g;c.fillRect(ox,oy,WZ.w*s,WZ.h*s)}c.strokeStyle='#07090f';c.lineWidth=6;c.strokeRect(ox+3,oy+3,WZ.w*s-6,WZ.h*s-6);c.strokeStyle='#c9a65a';c.lineWidth=2;c.strokeRect(ox+3,oy+3,WZ.w*s-6,WZ.h*s-6);
}
function renderWorldList(){const p=G.p;let h='<p class="mt">Eldoria\'nın 24 bölgesi. Işınlanmak için kamptaki Işınlanma Kapısı\'na git; bölgeler arası geçitlerden yürüyebilirsin.</p><div class="wgrid">';
 ZONES.forEach((Z,i)=>{const vis=p.visited.includes(i),bk=p.bossK[i],nq=Object.keys(QS).filter(id=>QS[id].z===i),dq=nq.filter(id=>p.qdone.includes(id)).length;
  h+='<div class="wcard t_'+Z.theme+(i===G.zi?' here':'')+(vis?'':' locked')+'"><b>'+(i+1)+'. '+(vis?Z.name:'???')+'</b><small>Sv '+Z.lv[0]+'-'+Z.lv[1]+(i===G.zi?' · <span class="ok">buradasın</span>':'')+'</small>'+(vis?'<small class="mt">Görev '+dq+'/'+nq.length+(bk?' · ✓ boss':'')+'</small>':'')+'</div>'});
 setH('worldList',h+'</div>')}
$('zmap').addEventListener('pointerdown',e=>{if(!G.p||G.scene!=='play')return;const r=$('zmap').getBoundingClientRect(),cv=$('zmap'),x=(e.clientX-r.left)/r.width*cv.width,y=(e.clientY-r.top)/r.height*cv.height,{s,ox,oy}=zmapXf();
 const wx=(x-ox)/s,wy=(y-oy)/s;if(wx<0||wy<0||wx>WZ.w||wy>WZ.h)return;G.p.dest={x:wx,y:wy};G.p.target=null;G.p.pend=null;blip(600);toast('Hedefe gidiliyor')});
/* ---------- altın patlaması (DOM) ---------- */
function goldBurst(g){const ui=$('ui');if(!ui)return;const d=document.createElement('div');d.className='goldfly';d.innerHTML='<b>+'+fmtN(g)+'</b><span>altın</span>';
 for(let i=0;i<14;i++){const c=document.createElement('i');const a=Math.random()*Math.PI*2,r=3+Math.random()*6;c.style.setProperty('--dx',(Math.cos(a)*r).toFixed(2)+'em');c.style.setProperty('--dy',(Math.sin(a)*r-3).toFixed(2)+'em');c.style.animationDelay=(Math.random()*.12).toFixed(2)+'s';d.appendChild(c)}
 ui.appendChild(d);setTimeout(()=>d.remove(),1600)}
/* ---------- Kaydırma konumu korunur: panel yeniden çizilince yukarı zıplamaz ---------- */
function scrollSnap(){const out=[];document.querySelectorAll('.panel.open').forEach(P=>{const sig=[...P.querySelectorAll('.tab.on')].map(t=>t.textContent).join('|');const list=[P,...P.querySelectorAll('*')].filter(e=>e.scrollTop>0||e.scrollLeft>0);
 list.forEach(e=>{let key;if(e===P)key='#';else if(e.id)key='#'+e.id;else{const cls=e.className&&typeof e.className==='string'?e.className.split(' ')[0]:e.tagName;const same=[...P.querySelectorAll(e.id?'#'+e.id:(cls&&e.className?'.'+CSS.escape(cls):e.tagName))];key=(cls||e.tagName)+':'+same.indexOf(e)}out.push({P,sig,key,top:e.scrollTop,left:e.scrollLeft})})});return out}
function scrollRestore(snap){for(const s of snap){if(!s.P.classList.contains('open'))continue;const sig=[...s.P.querySelectorAll('.tab.on')].map(t=>t.textContent).join('|');if(sig!==s.sig)continue;let e;
 if(s.key==='#')e=s.P;else if(s.key[0]==='#')e=s.P.querySelector(s.key);else{const [c,i]=s.key.split(':');const same=[...s.P.querySelectorAll(/^[A-Z]/.test(c)?c:'.'+CSS.escape(c))];e=same[+i]}
 if(e){e.scrollTop=s.top;e.scrollLeft=s.left}}}
['renderInv','renderQuest','renderNpc','renderWorld','renderBes','renderTeam','renderSkills','renderAch','renderMap','renderPuzzle','refreshUI'].forEach(n=>{const f=window[n];if(typeof f!=='function')return;window[n]=function(){const sn=scrollSnap();const r=f.apply(this,arguments);if(r&&r.then)r.then(()=>scrollRestore(sn));else scrollRestore(sn);return r}});
/* ---------- GÖK SAATİ: gece-gündüz göstergesi ---------- */
const SKYK=[[0,'#0a1230','#1a2450'],[300,'#1c1c44','#4a3260'],[360,'#e8885a','#6a6aa8'],[450,'#7ab4ec','#cfe6ff'],[720,'#5aa2ee','#bfe0ff'],[1020,'#78aee8','#e8d8b0'],[1110,'#f07a48','#8a4e98'],[1200,'#2a2a5e','#3a2a5a'],[1260,'#0e1636','#1c2450'],[1440,'#0a1230','#1a2450']];
function mixC(a,b,k){const pa=parseInt(a.slice(1),16),pb=parseInt(b.slice(1),16);const r=Math.round(((pa>>16)&255)*(1-k)+((pb>>16)&255)*k),g=Math.round(((pa>>8)&255)*(1-k)+((pb>>8)&255)*k),bl=Math.round((pa&255)*(1-k)+(pb&255)*k);return 'rgb('+r+','+g+','+bl+')'}
function skyAt(m){for(let i=0;i<SKYK.length-1;i++){const a=SKYK[i],b=SKYK[i+1];if(m>=a[0]&&m<=b[0]){const k=(m-a[0])/(b[0]-a[0]);return [mixC(a[1],b[1],k),mixC(a[2],b[2],k)]}}return [SKYK[0][1],SKYK[0][2]]}
const dayPhase=m=>m<300?'Gece':m<420?'Şafak':m<660?'Sabah':m<900?'Öğle':m<1110?'İkindi':m<1230?'Akşam':'Gece';
function hudClock(){const el=$('clock');if(!el||!G.p)return;const m=clockMin(),w=WX[(G.wx||{}).k]||WX.clear;
 if(!el._built){el._built=1;el.className='hit skyclock';el.innerHTML='<canvas id="skyc" width="264" height="72"></canvas><div class="ck"><b id="ckT"></b><span id="ckP"></span></div>'}
 const t=clockStr(),ph=dayPhase(m);if(el._t!==t){el._t=t;$('ckT').textContent=t;$('ckP').textContent=ph+' · '+((G.wx||{}).k==='clear'||!(G.wx||{}).k?(isNight()?'☾':'☀'):w.ic)+' '+(((G.wx||{}).k||'clear')==='clear'?(isNight()?'Açık':'Güneşli'):w.n);el.dataset.tx=wxFxTxt()+(isNight()?' · Gece: daha güçlü yaratıklar ve gece canavarları çıkar.':'')}
 const cv=$('skyc'),c=cv.getContext('2d'),W=cv.width,H=cv.height,[top,bot]=skyAt(m);c.clearRect(0,0,W,H);
 c.save();c.beginPath();c.roundRect(1,1,W-2,H-2,10);c.clip();
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,top);g.addColorStop(1,bot);c.fillStyle=g;c.fillRect(0,0,W,H);
 const nd=nightDark()/.55;if(nd>0){c.fillStyle='#fff';for(let i=0;i<26;i++){const x=(i*97)%W,y=(i*53)%(H-24)+3,tw=.4+.6*Math.abs(Math.sin(G.t*1.7+i));c.globalAlpha=nd*tw*.9;c.fillRect(x,y,i%5?1:2,i%5?1:2)}c.globalAlpha=1}
 // gök yayı: güneş 06-18, ay 18-06
 const day=m>=360&&m<1080,k=day?(m-360)/720:((m-1080+1440)%1440)/720,cx=14+k*(W-28),cy=H-14-Math.sin(k*Math.PI)*(H-30);
 c.strokeStyle='rgba(255,255,255,.18)';c.setLineDash([2,4]);c.beginPath();for(let i=0;i<=40;i++){const q=i/40,x=14+q*(W-28),y=H-14-Math.sin(q*Math.PI)*(H-30);i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.setLineDash([]);
 if(day){const rg=c.createRadialGradient(cx,cy,2,cx,cy,22);rg.addColorStop(0,'rgba(255,240,170,.95)');rg.addColorStop(.35,'rgba(255,200,80,.45)');rg.addColorStop(1,'rgba(255,180,60,0)');c.fillStyle=rg;c.beginPath();c.arc(cx,cy,22,0,TAU);c.fill();
  c.strokeStyle='rgba(255,230,140,.8)';c.lineWidth=1.5;for(let i=0;i<8;i++){const a=i*Math.PI/4+G.t*.3;c.beginPath();c.moveTo(cx+Math.cos(a)*9,cy+Math.sin(a)*9);c.lineTo(cx+Math.cos(a)*13,cy+Math.sin(a)*13);c.stroke()}
  c.fillStyle='#fff3b8';c.beginPath();c.arc(cx,cy,6.5,0,TAU);c.fill()}
 else{const rg=c.createRadialGradient(cx,cy,2,cx,cy,18);rg.addColorStop(0,'rgba(220,230,255,.6)');rg.addColorStop(1,'rgba(180,200,255,0)');c.fillStyle=rg;c.beginPath();c.arc(cx,cy,18,0,TAU);c.fill();
  c.fillStyle='#eef2ff';c.beginPath();c.arc(cx,cy,7,0,TAU);c.fill();c.fillStyle=mixC(top.startsWith('#')?top:'#0a1230','#0a1230',0);c.fillStyle=top;c.beginPath();c.arc(cx+3.5,cy-2.5,6,0,TAU);c.fill()}
 // ufuk: tepeler + ağaç siluetleri
 c.fillStyle=nd>.5?'#070a12':'#14200f';c.globalAlpha=.92;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=6)c.lineTo(x,H-11-Math.sin(x*.045)*4-Math.sin(x*.11+1)*2);c.lineTo(W,H);c.fill();
 for(let x=10;x<W;x+=37){c.beginPath();c.moveTo(x,H-12);c.lineTo(x+5,H-25-(x%3)*2);c.lineTo(x+10,H-12);c.fill()}c.globalAlpha=1;
 // hava: yağmur/kar çizgileri
 const wk=(G.wx||{}).k;if(wk==='rain'||wk==='storm'){c.strokeStyle='rgba(180,210,255,.45)';c.lineWidth=1;for(let i=0;i<18;i++){const x=(i*41+G.t*120)%W,y=(i*23+G.t*160)%H;c.beginPath();c.moveTo(x,y);c.lineTo(x-3,y+7);c.stroke()}}
 if(wk==='snow'){c.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<16;i++){c.fillRect((i*37+Math.sin(G.t+i)*6)%W,(i*19+G.t*20)%H,2,2)}}
 c.restore();c.strokeStyle='#c9a24b';c.lineWidth=1.5;c.beginPath();c.roundRect(1,1,W-2,H-2,10);c.stroke()}
setInterval(()=>{try{if(G.p&&G.scene==='play')hudClock()}catch(e){}},120);
/* ---------- ALT HUD: ortada menü + iksirler, sağ altta kuşanılan yetenekler ---------- */
const HUDMENU=[['inv','Karakter','C','c_plate_iron'],['skills','Yetenek','K','tome2'],['team','Takım','T','s_crusader'],['quest','Görev','L','mat_scroll'],['map','Harita','M','mat_map'],['bes','Yaratıklar','B','mat_horn'],['ach','Başarım','J','h_crown_gold'],['menu','Menü','Esc','ring_gold']];
{const m=$('menu');if(m)m.remove()}
/* ---------- Kapat (×) düğmesi panel başlığına sabitlenir: aşağı kaydırınca kaybolmaz ---------- */
function pinCloseBtns(){document.querySelectorAll('.panel').forEach(P=>{const x=[...P.children].find(e=>e.classList&&e.classList.contains('xbtn'));if(!x)return;const hd=[...P.children].find(e=>(e.tagName==='H3'&&!e.id)||(e.classList&&e.classList.contains('npchead')));if(hd){hd.appendChild(x)}else x.classList.add('xstick')})}
pinCloseBtns();
/* ---------- 4) ALT HUD v2: ortada menü madalyonları, sağ altta yetenek + iksir kutusu ---------- */
const HUDMENU2=[['inv','Karakter','C','c_plate_iron'],['skills','Yetenekler','K','tome2'],['team','Takım','T','s_crusader'],['quest','Görevler','L','mat_scroll'],['map','Harita','M','mat_map'],['bes','Yaratıklar','B','mat_horn'],['ach','Başarımlar','J','h_crown_gold'],['recall','Kampa Dön','H','orb_purple'],['menu','Menü','Esc','ring_gold']];
const POTD={hp:'Canının %45\'ini yeniler',mp:'Kaynağının %50\'sini yeniler',cure:'Tüm kötü etkileri (zehir, yanık, sersemlik…) siler',rev:'Savaşta düşen bir dostu %50 canla diriltir',elixir:'Tüm takımın canını ve kaynağını tamamen yeniler'};
function buildBar(){const p=G.p;if(!p)return;
 if(!$('bar')._v2){$('bar')._v2=1;$('bar').className='mnubar';$('bar').innerHTML=HUDMENU2.map(m=>'<button class="mdl'+(m[0]==='recall'?' rc':'')+'" data-act="'+m[0]+'" data-lbl="'+m[1]+'"><span class="ring">'+icoFill(m[3])+'</span><em>'+m[2]+'</em><b>'+m[1]+'</b></button>').join('')}
 let d=$('skdock');if(!d){d=document.createElement('div');d.id='skdock';d.className='hit';$('hud').appendChild(d)}
 const max=loadSlots(p),kk=p.load.join(',')+max+'|'+['hp','mp','cure','rev','elixir'].map(k=>p.pot[k]||0).join(',');if(d._k===kk)return;d._k=kk;
 let s='<div class="skh">HAZIR YETENEKLER</div><div class="skg">';for(let i=0;i<max;i++){const id=p.load[i],sk=id&&SKX[id];s+='<button class="slot sk'+(sk?' el_'+(sk.el||'phys'):' empty')+'" data-act="skills"'+(sk?' data-skt="'+id+'"':' data-tx="Boş yuva"')+'>'+(sk?icoFill(skillIcon(sk,CLS[p.cls].style)):'')+'<em class="key">'+(i+1)+'</em>'+(sk?'<span class="skn"><b>'+esc(sk.n)+'</b><small>'+(typeof elName==='function'&&sk.pow?elName(sk.el||'phys'):skType(sk))+'</small></span>':'<span class="skn"><small>boş yuva</small></span>')+'</button>'}
 s+='</div><div class="skh">İKSİRLER</div><div class="skg pots">';[['hp','Z'],['mp','X'],['cure','V'],['rev',''],['elixir','']].forEach(([k,key])=>{const n=p.pot[k]||0;s+='<button class="slot pot'+(n?'':' none')+'" '+(key?'data-act="pot:'+k+'"':'')+' data-tx="'+POTN[k]+(key?' ('+key+')':'')+' — '+POTD[k]+(key?'':' · yalnızca savaşta')+' · Elinde: '+n+'">'+icoFill(POTICON[k])+(key?'<em class="key">'+key+'</em>':'')+'<b class="cnt">'+n+'</b></button>'});
 d.innerHTML=s+'</div>'}
// ruhlar kaldırıldı
setInterval(()=>{try{if(G.p&&G.p.summons&&G.p.summons.length)G.p.summons=[]}catch(e){}},1000);
/* ---------- 6) OLAY BİLDİRİMLERİ: olaya göre süslü ama küçük kartlar ---------- */
const NTK={rare:{ic:'★',c:'#c07cff',l:'NADİR YARATIK'},gob:{ic:'◉',c:'#ffcf4a',l:'HAZİNE'},shrine:{ic:'✦',c:'#7fe0ff',l:'SUNAK'},merch:{ic:'⚖',c:'#7be07b',l:'GEZGİN TÜCCAR'},
 night:{ic:'☾',c:'#9aa8ff',l:'GECE'},dawn:{ic:'☀',c:'#ffc870',l:'ŞAFAK'},inv:{ic:'⚔',c:'#ff6a4a',l:'İSTİLA'},boss:{ic:'☠',c:'#ff4d6d',l:'BOSS'},zone:{ic:'⌖',c:'#e3bf6a',l:'BÖLGE'},
 lvl:{ic:'▲',c:'#ffe48a',l:'SEVİYE'},skill:{ic:'✧',c:'#ffd27a',l:'YENİ YETENEK'},rcp:{ic:'📜',c:'#e8d8b0',l:'TARİF'},rcpM:{ic:'📜',c:'#ffb84a',l:'USTA TARİF'},gather:{ic:'⛏',c:'#9af0ff',l:'MESLEK'},fish:{ic:'🐟',c:'#ffae3a',l:'EFSANEVİ'},
 rift:{ic:'♜',c:'#c8a0ff',l:'KADİM KAPI'},buff:{ic:'⬆',c:'#8af0a8',l:'KUTSAMA'},epic:{ic:'✺',c:'#ff9a2e',l:'DESTANSI'},ach:{ic:'🏆',c:'#ffd76a',l:'BAŞARIM'},info:{ic:'◆',c:'#e3bf6a',l:''}};
function ntKind(t,s){const x=(t||'')+' '+(s||'');if(/Başarı/.test(s||''))return'ach';if(/^★|Nadir/.test(t))return'rare';if(/^◉|Goblin/.test(x))return'gob';if(/^✦|Sunak|sunak/.test(x))return'shrine';if(/^⚖|Tüccar/.test(x))return'merch';
 if(/^☾|Gece/.test(t))return'night';if(/^☀|Şafak/.test(t))return'dawn';if(/İstila|istila|^⚔/.test(x))return'inv';if(/^☠|düştü|Boss|BOSS/.test(x))return'boss';if(/Yeni Yetenek/i.test(t))return'skill';
 if(/SEVİYE|Seviye \d|^Sv /.test(t))return'lvl';if(/Zengin Damar/.test(t))return'gather';if(/BALIK|🐟/.test(x))return'fish';if(/Zindan|Kule|Kat/.test(x))return'rift';if(/İksiri|dakika|Kutsama/.test(x))return'buff';
 if(/UYANIŞ|EFSANE|Yıldız/.test(x))return'epic';if(G.Z&&(t===G.Z.name||(G.W&&G.W.regions&&G.W.regions.some(r=>r.name===t))))return'zone';return'info'}
G.notify=1;
function banner(t,s){notify(ntKind(t,s),t,s)}
/* ---------- 7) SAVAŞ EKRANI v2 ---------- */
// zemin halkaları: aktif birim altın, takım mavi, düşman kırmızı; limit dolunca kahraman altın alev
function drawBtRing(c,u,x,y){const bt=G.bt;if(!bt)return;const act=bt.active===u,rw=u.side==='e'?Math.max(34,monW(u.d,u.sc)*.46):40,ry=rw*.3;
 const col=act?'255,214,110':u.side==='p'?'110,170,255':u.boss?'255,70,90':'255,110,90';c.save();
 c.globalAlpha=act?.55+Math.sin(G.t*6)*.2:.28;c.strokeStyle='rgba('+col+',1)';c.lineWidth=act?3:2;c.beginPath();c.ellipse(x,y+2,rw,ry,0,0,TAU);c.stroke();
 if(act){c.globalAlpha=.18;c.fillStyle='rgba('+col+',1)';c.fill();c.globalAlpha=.5;c.lineWidth=1;c.beginPath();c.ellipse(x,y+2,rw+8+Math.sin(G.t*6)*3,ry+3,0,0,TAU);c.stroke()}
 if(u.isP&&bt.limit>=100){c.globalCompositeOperation='lighter';c.globalAlpha=.35+Math.sin(G.t*8)*.15;glowXY(c,x,y-50,90,'rgba(255,200,80,.5)');if(Math.random()<.4)bt.fx&&G.parts&&G.parts.push({x:x+rnd(-30,30),y:y-rnd(0,90),vx:rnd(-10,10),vy:-rnd(40,90),life:.8,max:.8,col:pick(['#ffe48a','#ffb84d','#fff']),sz:3,ng:1})}
 c.restore()}
// arka plan: arena zemini, ufuk sisi, kenar karartması
const BGC2={};
{const _ub=updBattleUI;updBattleUI=function(){_ub.apply(this,arguments);const bt=G.bt;if(!bt)return;
 const ord=[bt.active].concat(bt.order).filter(u=>u&&u.alive).slice(0,9),key=ord.map(u=>(u.uid||(u.uid=Math.random()))+'').join(',');const el=$('btOrder');
 if(el._k2!==key){el._k2=key;el.className='ordv2';el.innerHTML='<b class="ol">SIRA</b>'+ord.map((u,i)=>'<div class="oq '+u.side+(i===0?' now':'')+(u.boss?' boss':'')+'" data-tx="'+txa(u.name+' · Sv '+u.lvl)+'"><canvas width="'+(i===0?56:40)+'" height="'+(i===0?56:40)+'"></canvas>'+(i===0?'<em>ŞİMDİ</em>':'')+'</div>'+(i===0?'<i class="osep">❯</i>':'')).join('');
  const cs=el.querySelectorAll('canvas');ord.forEach((u,i)=>{try{ordPortrait(cs[i],u)}catch(e){}})}
 // limit küresi
 const lb=$('limBox');if(lb){if(!lb._v2){lb._v2=1;lb.className='lim2';lb.innerHTML='<i id="limF" hidden></i><div class="lorb"><i id="limF2"></i><span id="limT"></span></div><b>LİMİT</b><small id="limN"></small>'}
  const v=Math.floor(bt.limit);lb.style.setProperty('--lv',v);$('limT').textContent=v>=100?'HAZIR':v+'%';$('limN').textContent=heroLimit(G.p).n;const full=v>=100;if(full&&!lb.classList.contains('full')){sfx('magic-holy-1',.5);popup&&bt.heroes[0]&&popup(bt.heroes[0],'LİMİT HAZIR!','#ffd76a',20)}lb.classList.toggle('full',full)}}}
/* ---------- 10) SAVAŞ KONSOLU v3: altta sıcak, oyun gibi bir panel ---------- */
const STYLE_IC={shoot:'attacks/bow',cast:'attacks/magic-missile',thrust:'attacks/spear'};
// limit küresi: dolunca tıklanınca ulti
setInterval(()=>{try{const bt=G.bt,lb=$('limBox');if(!bt||!lb)return;const ok=bt.limit>=100&&bt.pending&&bt.pending.u&&bt.pending.u.isP&&!bt.targeting;if(ok){lb.dataset.bact='limit';lb.dataset.tx='<b>'+heroLimit(G.p).n+'</b><br>Limit dolu — ultimate hazır.'}else{delete lb.dataset.bact;lb.dataset.tx='Limit: hasar verdikçe ve aldıkça dolar. Dolunca ultimate yeteneğini kullanabilirsin.'}lb.classList.toggle('go',!!ok)}catch(e){}},200);
/* ---------- 11) Zafer ekranı: 5 sn sonra otomatik devam (üzerine gelince durur) ---------- */
{let vt=null,hov=false;const V=()=>$('pVic');
 document.addEventListener('mouseover',e=>{hov=!!(V()&&V().contains(e.target))});
 setInterval(()=>{try{const v=V();if(!v)return;const btn=v.querySelector('[data-act="vicok"]');if(!v.classList.contains('open')||G.testFast){vt=null;if(btn&&btn._b){btn.textContent='Devam';btn._b=0}return}
  if(vt==null)vt=5;if(!hov)vt-=.25;btn._b=1;const n=Math.max(0,Math.ceil(vt));btn.innerHTML='Devam <span class="vcd">'+(hov?'⏸':n)+'</span>';btn.style.setProperty('--vp',Math.max(0,vt/5));
  if(vt<=0){vt=null;act('vicok')}}catch(e){}},250)}
/* ---------- 12) SAVAŞ ARAYÜZÜ v5: gece mavisi cam paneller, büyük karolar, hedef çerçevesi ---------- */
const ELIC={fire:'🔥',ice:'❄',thun:'⚡',earth:'⛰',wind:'🌀',holy:'✦',dark:'☾',phys:'⚔'};
function elChip(e,cls){const E=EL[e];if(!E)return'';return '<span class="elc '+(cls||'')+'" style="--c:'+E.c+'">'+(ELIC[e]||'')+' '+E.n+'</span>'}
function showMenu(mode){const bt=G.bt,u=bt.pending&&bt.pending.u;if(!u)return;clearTarget();G.menuMode=mode;const C=$('btCmd'),p=G.p,t=estTarget();let h='';
 C.className='frame cmd5 m-'+mode;
 if(mode==='main'){const be=estDmg(u,{pow:1,el:u.attEl},t);const rk=recentKey(u),rc=((p.recent||{})[rk]||[]).map(id=>u.skills.findIndex(s=>s.id===id)).filter(i=>i>=0);const q=u.skills.map((s,i)=>i).slice(0,8);
  const pb=(a,ic,l,sub,dis,tip,cls)=>'<button class="pbtn'+(cls?' '+cls:'')+'" data-bact="'+a+'"'+(dis?' disabled':'')+' data-tx="'+txa(tip)+'">'+icoHTML(ic,34)+'<span><b>'+l+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</span></button>';
  h+='<div class="c5head"><span class="who">'+esc(u.full||u.name)+'</span><span class="mt">sıra sende</span>'+(t?'<span class="tg">hedef: <b>'+esc(t.name)+'</b></span>':'')+'</div>';
  h+='<div class="pbtns">'+(u.isP&&bt.limit>=100?pb('limit','attacks/lightbeam','ULTİ',heroLimit(p).n,false,'<div class=ttl>'+heroLimit(p).n+'</div><p>Limit dolu — ultimate yeteneğini kullan!</p>','ult'):'')+
   pb('attack',STYLE_IC[u.style]||'attacks/sword-human','Saldır',atkSub(u,be),false,atkTip(u,be,t),'atk')+
   pb('items','pot_hp','Eşya','iksirler',false,'<div class=ttl>Eşyalar</div><p>Can, kaynak ve diğer iksirler.</p>')+
   pb('guard','attacks/heater-shield','Savun','',false,'<div class=ttl>Savun</div><p>Bu tur alınan hasar azalır ve %10 kaynak kazanırsın.</p>')+
   pb('flee','attacks/foot-boot','Kaç','',bt.boss,bt.boss?'<p>Bosstan kaçılmaz.</p>':'<div class=ttl>Kaç</div><p>Savaştan kaçmayı dener.</p>','sm')+'</div>';
  h+='<div class="c5q"><small>YETENEKLER · '+(u.res_n||'Kaynak')+': '+Math.floor(u.mp)+' / '+u.maxMp+'</small><div class="qtiles">'+q.map(i=>tileHTML(u,u.skills[i],i,t)).join('')+'</div></div>';
 }else if(mode==='skills'){h+='<div class="c5head"><span class="who">Yetenekler</span><span class="mt">'+(u.res_n||'Kaynak')+': <b class="mpv">'+Math.floor(u.mp)+'</b> / '+u.maxMp+'</span>'+(t?'<span class="tg">hedef: <b>'+esc(t.name)+'</b></span>':'')+'<button class="c3x" data-bact="back">✕</button></div><div class="tgrid">'+u.skills.map((s,i)=>tileHTML(u,s,i,t)).join('')+'</div>';
 }else if(mode==='items'){h+='<div class="c5head"><span class="who">Eşyalar</span><button class="c3x" data-bact="back">✕</button></div><div class="tgrid it">';
  [['hp','Canının %45\'ini yeniler'],['mp','Kaynağının %50\'sini yeniler'],['cure','Kötü etkileri siler'],['rev','Düşen dostu %50 canla diriltir'],['elixir','Tüm takımı tamamen yeniler']].forEach((a,i)=>{const n=p.pot[a[0]]||0;h+='<button class="tile'+(n?'':' dis')+'" style="--ec:#ffd76a;--d:'+(i*.03)+'s" data-bact="it:'+a[0]+'"'+(n?'':' disabled')+' data-tx="'+txa('<div class=ttl>'+POTN[a[0]]+'</div><p>'+a[1]+'</p><div class=tft><span>Elinde: '+n+'</span></div>')+'">'+icoHTML(POTICON[a[0]],48)+'<em class="tc">×'+n+'</em><span class="tn">'+POTN[a[0]]+'</span></button>'});h+='</div>'}
 C.innerHTML=h;C.hidden=false}
// takım kartları: limit göstergesi oyuncunun kartında
function buildPartyCards(){const bt=G.bt,P=$('btParty');let dock=$('btDock');if(!dock){dock=document.createElement('div');dock.id='btDock';$('bt').insertBefore(dock,$('bt').firstChild)}
 P.innerHTML='<div class="pcs5">'+bt.heroes.map((u,i)=>'<div class="hc pc5'+(u.isP?' me':'')+'" id="hc'+i+'" style="--d:'+(i*.07)+'s"><div class="pcp"><canvas width="64" height="64"></canvas><b class="plv">'+u.lvl+'</b></div><div class="hci"><div class="hcn"><b>'+esc(u.name)+'</b><span class="hcs"></span></div><div class="bar hp"><i></i><span></span></div><div class="bar mp"><i></i><span></span></div>'+(u.isP?'<div class="lgauge" id="lgauge"><i></i><span>LİMİT</span></div>':'')+'</div></div>').join('')+'</div><div class="lim" id="limBox" hidden><i id="limF"></i></div>';
 bt.heroes.forEach((u,i)=>{const f=charFaceCanvas(u.ch,64);if(f)$('hc'+i).querySelector('canvas').getContext('2d').drawImage(f,0,0)})}
setInterval(()=>{try{const bt=G.bt,g=$('lgauge');if(!bt||!g)return;const v=Math.floor(bt.limit),full=v>=100,ok=full&&bt.pending&&bt.pending.u&&bt.pending.u.isP&&!bt.targeting;
 g.firstChild.style.width=v+'%';g.lastChild.textContent=full?'✦ ULTİ HAZIR':'LİMİT '+v+'%';const card=g.closest('.hc');card.classList.toggle('ultr',full);
 if(ok){g.dataset.bact='limit';g.dataset.tx='<div class=ttl>'+heroLimit(G.p).n+'</div><p>Limit dolu — ultimate hazır.</p>'}else{delete g.dataset.bact;g.dataset.tx='<div class=ttl>Limit</div><p>Hasar verdikçe ve aldıkça dolar. Dolunca ultimate yeteneğin açılır.</p>'}}catch(e){}},200);
// hava durumu: sağ üstte küçük rozet, detay üzerine gelince
function wxChipUpd(){const bt=$('bt');if(!bt||bt.hidden)return;let c=$('btWx');if(!c){c=document.createElement('div');c.id='btWx';c.className='hit';bt.appendChild(c)}
 if(G.rift){c.hidden=true;return}c.hidden=false;const k=wxKey(),W=WX[k]||WX.clear,sig=k+isNight();if(c._s===sig)return;c._s=sig;const f=Object.assign({},W.fx);if(isNight()){f.dark=(f.dark||0)+.2;f.holy=(f.holy||0)-.1}
 const ic=k==='clear'?(isNight()?'☾':'☀'):W.ic;c.className='hit wx5';c.innerHTML='<span class="wi">'+ic+'</span><span class="wn">'+(k==='clear'&&!isNight()?'Güneşli':W.n)+(isNight()?' · Gece':'')+'</span>'+Object.keys(f).filter(e=>f[e]).map(e=>'<span class="we '+(f[e]>0?'up':'dn')+'" style="--c:'+EL[e].c+'">'+pxi(e)+(f[e]>0?'▲':'▼')+'</span>').join('');
 c.dataset.tx='<div class=ttl>'+ic+' '+(k==='clear'&&!isNight()?'Güneşli':W.n)+(isNight()?' · Gece':'')+'</div><div class=wxl>'+wxBattleLines().join('')+'</div>'}
// hedef çerçevesi (düşmanın üzerine gelince)
{const _ub2=updBattleUI;updBattleUI=function(){_ub2.apply(this,arguments);const bt=G.bt;if(!bt)return;const inf=$('btInfo'),h=bt.hover;if(!h||!h.alive){inf.hidden=true;return}
 const known=h.side==='e'?foeKnown(h):true,key=(h.uid||(h.uid=Math.random()))+'|'+Math.ceil(h.hp)+'|'+Object.keys(h.st).join()+'|'+(h.shd||0)+'|'+known;inf.hidden=false;inf.className='tf5 '+h.side;if(inf._k5===key&&inf._os===inf._s)return;inf._k5=key;inf._os=inf._s;
 let s='<div class="tfh"><canvas width="56" height="56"></canvas><div class="tfn"><b style="color:'+(h.side==='e'?lvlCol(h.lvl):'#bfe0ff')+'">'+esc(h.name)+'</b><span>Sv '+h.lvl+(h.boss?' · <em class=bs>BOSS</em>':h.elite?' · <em class=el>ELİT</em>':h.d&&h.d.rare?' · <em class=rr>NADİR</em>':'')+'</span></div></div>';
 s+='<div class="tfbar"><i style="width:'+(h.hp/h.maxHp*100)+'%"></i><span>'+fmtN(Math.ceil(h.hp))+' / '+fmtN(h.maxHp)+'</span></div>';if(h.shd>0)s+='<div class="tfbar sh"><i style="width:'+(h.shd/h.shdMax*100)+'%"></i><span>🛡 '+fmtN(h.shd)+'</span></div>';
 if(h.side==='e'){s+='<div class="tfr"><small>ZAYIF</small>'+(known?(h.weak.map(e=>elChip(e)).join('')||'<i class=mt>yok</i>'):'<i class=mt>? — bir kez yen ya da Analiz et</i>')+'</div><div class="tfr"><small>DİRENÇLİ</small>'+(known?(h.res.concat(h.imm||[]).map(e=>elChip(e,'res')).join('')||'<i class=mt>yok</i>'):'<i class=mt>?</i>')+'</div>';
  if(h.aff)s+='<div class="tfr"><small>ELİT</small><span class="aff">'+affName(h.aff)+'</span></div>';for(const m of (h.mech||[]))s+='<div class="tfm" style="--c:'+MECH[m].c+'"><b>'+MECH[m].ic+' '+MECH[m].n+'</b><span>'+MECH[m].d+'</span></div>';if(h.charging)s+='<div class="tfm warn"><b>⚠ Güç topluyor!</b><span>Sonraki turda ağır vuracak — savun!</span></div>'}
 const sts=Object.keys(h.st);if(sts.length)s+='<div class="tfr st">'+sts.map(k=>'<span class="stc" style="--c:'+ST[k].c+'">'+ST[k].n+' '+h.st[k]+'</span>').join('')+'</div>';
 inf.innerHTML=s;const cv=inf.querySelector('canvas');try{if(h.side==='e')ordPortrait(cv,h);else{const f=charFaceCanvas(h.ch,56);if(f)cv.getContext('2d').drawImage(f,0,0)}}catch(e){}}}
/* ---------- 13) v5.1: büyük karolar, kombo rozeti, zengin açıklamalar, ulti ---------- */
function skFxLines(s){const o=[];if(s.st)s.st.forEach(x=>o.push((ST[x[0]]?ST[x[0]].n:x[0])+' %'+Math.round(Math.min(1,x[1])*100)+' · '+x[2]+' tur'));if(s.buff)o.push('Güçlendirir: '+s.buff.map(b=>ST[b[0]]?ST[b[0]].n:b[0]).join(', '));if(s.heal)o.push('İyileştirir ×'+s.heal);if(s.cure)o.push('Kötü etkileri siler');if(s.revive)o.push('Diriltir');if(s.hits>1)o.push(s.hits+' kez vurur');if(s.mpgain)o.push('+%'+Math.round(s.mpgain*100)+' kaynak');
 if(s.bonus)o.push('<b class=cmb>KOMBO:</b> '+(ST[s.bonus[0]]?ST[s.bonus[0]].n:s.bonus[0])+' olan hedefe ×'+s.bonus[1]);if(s.det)o.push('<b class=cmb>PATLAT:</b> '+(ST[s.det[0]]?ST[s.det[0]].n:s.det[0])+' yığınlarını patlatır');if(s.exec)o.push('<b class=cmb>İNFAZ:</b> canı %'+Math.round(s.exec*100)+' altındaki hedefe ×2');return o}
function tileHTML(u,s,i,t){const cl=cdLeft(u,s),dis=u.mp<s.cost||cl,ec=EL[s.el]&&s.pow?EL[s.el].c:'#e8c878',e=(s.tgt==='one'||s.tgt==='all')&&s.pow?estDmg(u,s,t):null,wm=s.pow&&s.el&&s.el!=='phys'&&typeof wxMul==='function'?wxMul(s.el):1,fx=skFxLines(s);
 const mk={weak:'<span class=up>Hedef bu elemente ZAYIF (×1.6)</span>',res:'<span class=dn>Hedef bu elemente dirençli (×0.5)</span>',imm:'<span class=dn>Hedef bu elemente bağışık</span>','?':'<span class=mt>Hedefin direnci bilinmiyor</span>'}[e&&e.mark]||'';
 const tip='<div class=ttl style="color:'+ec+'">'+esc(s.n)+(s.rank>1?' <small>Kademe '+s.rank+'</small>':'')+'</div><div class=tsub>'+[skType(s),TGTN[s.tgt]].filter((v,i,A)=>v&&A.findIndex(x=>x&&x.toLowerCase()===v.toLowerCase())===i).join(' · ')+'</div><p>'+esc(s.d||'')+'</p>'+
  '<div class=trow><span>Hasar türü</span><b style="color:'+ec+'">'+(s.pow?elName(s.el):'—')+'</b></div>'+(s.pow?'<div class=trow><span>Güç</span><b>×'+s.pow+(s.hits>1?' ×'+s.hits:'')+'</b></div>':'')+(e?'<div class=trow><span>Tahmini hasar</span><b class=gold>≈'+fmtN(e.d)+(s.tgt==='all'?' <small>(her birine)</small>':'')+'</b></div>':'')+
  (fx.length?'<div class=tfx>'+fx.map(x=>'<div>• '+x+'</div>').join('')+'</div>':'')+(e&&e.cmb?'<div class=tcmb>✦ '+e.cmb+' ŞU AN AKTİF!</div>':'')+(mk?'<div>'+mk+'</div>':'')+
  '<div class=tft><span>💧 '+s.cost+' '+(u.res_n||'kaynak')+'</span>'+(s.cd?'<span>⌛ '+s.cd+' tur</span>':'')+(Math.abs(wm-1)>.01?'<span class='+(wm>1?'up':'dn')+'>Hava '+(wm>1?'+':'')+Math.round((wm-1)*100)+'%</span>':'')+'</div>'+(cl?'<div class=dn>'+cl+' tur daha bekliyor</div>':u.mp<s.cost?'<div class=dn>Yeterli kaynak yok</div>':'');
 return '<button class="tile'+(dis?' dis':'')+(e&&e.cmb&&!dis?' combo':'')+'" style="--ec:'+ec+';--d:'+(i*.03)+'s" data-bact="sk:'+i+'"'+(dis?' disabled':'')+' data-tx="'+txa(tip)+'">'+icoHTML(skillIcon(s,u.style),48)+'<em class="tc">'+s.cost+'</em>'+(cl?'<i class="tcd">'+cl+'</i>':'')+(e?'<b class="te'+(e.mark==='weak'?' w':e.mark==='res'||e.mark==='imm'?' r':'')+'">'+fmtN(e.d)+'</b>':'')+(Math.abs(wm-1)>.01?'<i class="twx '+(wm>1?'up':'dn')+'">'+(wm>1?'▲':'▼')+'</i>':'')+(e&&e.cmb&&!dis?'<i class="tcb">'+e.cmb+'</i>':'')+'<span class="tn">'+esc(s.n)+'</span></button>'}
// ulti düğmesi: zengin tasarım + açıklama
{const _sm5=showMenu;showMenu=function(mode){_sm5.apply(this,arguments);const b=$('btCmd').querySelector('.pbtn.ult');if(!b)return;const p=G.p,L=heroLimit(p),bt=G.bt,u=bt.pending.u,t=estTarget(),e=L.pow?estDmg(u,L,t):null,ec=EL[L.el]?EL[L.el].c:'#ffd76a';
 b.innerHTML='<span class="ufl"></span>'+icoHTML('attacks/lightbeam',38)+'<span><small class="uk">ULTİ</small><b>'+esc(L.n)+'</b>'+(e?'<small>≈'+fmtN(e.d)+(L.tgt==='all'?' her birine':'')+'</small>':'')+'</span>';
 b.dataset.tx='<div class=ttl style="color:#ffd76a">✦ '+esc(L.n)+'</div><div class=tsub>Ultimate · '+(TGTN[L.tgt]||'')+'</div><p>Limit dolunca kullanılabilen en güçlü yeteneğin.</p>'+(L.pow?'<div class=trow><span>Hasar türü</span><b style="color:'+ec+'">'+elName(L.el)+'</b></div><div class=trow><span>Güç</span><b>×'+(+L.pow).toFixed(1)+'</b></div>':'')+(e?'<div class=trow><span>Tahmini hasar</span><b class=gold>≈'+fmtN(e.d)+'</b></div>':'')+(L.heal?'<div class=trow><span>İyileştirme</span><b>×'+L.heal+'</b></div>':'')+(skFxLines(L).length?'<div class=tfx>'+skFxLines(L).map(x=>'<div>• '+x+'</div>').join('')+'</div>':'')+'<div class=tft><span>Kaynak harcamaz</span><span>Limit sıfırlanır</span></div>'}}
/* ---------- 14) İpucu takılı kalmasın; gök saati minimapin altına ---------- */
document.addEventListener('mousemove',e=>{const t=$('tip');if(!t||t.hidden)return;const el=document.elementFromPoint(e.clientX,e.clientY);if(!el||!el.closest||!el.closest('[data-tip],[data-stt],[data-skt],[data-tx]'))hideTip()},{passive:true});
$('ui').addEventListener('mouseleave',()=>hideTip());
{const c=$('clock'),tr=$('tr');if(c&&tr)tr.appendChild(c)}
/* ---------- 15) Piksel ikonlar (emoji yerine) ---------- */
function pxi(n,cls){const i=PIXI[n];if(i==null)return'';return '<i class="pxi'+(cls?' '+cls:'')+'" style="background-position:'+(i/(PIXN-1)*100).toFixed(4)+'% 0"></i>'}
Object.assign(ELIC,{fire:pxi('fire'),ice:pxi('ice'),thun:pxi('thun'),earth:pxi('earth'),wind:pxi('wind'),holy:pxi('holy'),dark:pxi('dark'),phys:pxi('phys')});
const WXPX={clear:'sun',rain:'rain',storm:'storm',snow:'snow',fog:'fog',sand:'sand',ash:'ash'};
const wxIcon=()=>{const k=(G.wx&&G.wx.k)||'clear';return pxi(k==='clear'&&isNight()?'moon':WXPX[k]||'sun')};
function elName(e){return (ELIC[e||'phys']||'')+' '+(!e||e==='phys'?'Fiziksel':EL[e]?EL[e].n:e)}
// ipucu metinlerindeki emoji simgeleri piksel ikonlara çevir
{const RX=[[/💧/g,()=>pxi('drop')],[/⌛/g,()=>pxi('hour')],[/🎯/g,()=>pxi('target')],[/🛡/g,()=>pxi('shield')]];
 const _st=showTip;showTip=function(el,ev){_st.apply(this,arguments);const t=$('tip');if(t.hidden)return;let h=t.innerHTML,ch=h;for(const [r,f] of RX)h=h.replace(r,f());if(h!==ch)t.innerHTML=h;paintIcons(t)}}
// gök saati ve savaş hava rozeti: piksel ikon
{const _hc=hudClock;hudClock=function(){_hc.apply(this,arguments);const p=$('ckP');if(!p)return;const k=(G.wx&&G.wx.k)||'clear',sig=k+isNight()+dayPhase(clockMin());if(p._px===sig)return;p._px=sig;const W=WX[k]||WX.clear;p.innerHTML=dayPhase(clockMin())+' · '+wxIcon()+' '+(k==='clear'?(isNight()?'Açık':'Güneşli'):W.n)}}
{const _wc=wxChipUpd;wxChipUpd=function(){const c=$('btWx'),s0=c&&c._s;_wc.apply(this,arguments);const c2=$('btWx');if(c2&&c2._s!==c2._pxs){c2._pxs=c2._s;const wi=c2.querySelector('.wi');if(wi)wi.innerHTML=wxIcon();c2.dataset.tx=(c2.dataset.tx||'').replace(/^<div class=ttl>[^ ]+ /,'<div class=ttl>')}}}
/* ---------- 16) Haritada üzerine gelince açıklama (NPC, nesne, yaratık...) ---------- */
const ROLED={shop:'Eşya, iksir ve binek alıp satar. Toplu satış burada.',smith:'Eşyalarını güçlendirir (basma), mücevher takar, tamir eder.',craft:'Simya, tarifle eşya üretimi ve mücevhercilik. Tarif satar.',trainer:'Yetenek ve pasif öğretir, kademelerini yükseltir. Sınıf ustalığı görevi.',quest:'Bölgenin ana görevlerini verir.',rift:'Zindan ve Sonsuz Kule kapılarını açar.',bounty:'Ödül sözleşmeleri: belirli yaratıkları avla, ödül al.',lore:'Dünyanın geçmişini anlatır, yan görev verebilir.',ally:'Yanına yoldaş olarak katılabilir.',side:'Yan görevler veren gezgin.'};
function mapTipHTML(o){const p=G.p,x=o.o;switch(o.t){
 case 'e':{const d=x.d,tags=[x.boss?'BOSS':'',d.fb?'Saha Bossu':'',d.rare?'Nadir':'',x.elite?'Elit':'',x.inv?'İstilacı':'',x.night?'Gece Avcısı':''].filter(Boolean);const kb=p.bes[x.type];const known=kb&&(kb.k>=1||kb.sc);
  return '<div class=ttl style="color:'+lvlCol(x.lvl)+'">'+esc((x.aff?affName(x.aff)+' ':'')+d.n)+'</div><div class=tsub>Sv '+x.lvl+(tags.length?' · '+tags.join(' · '):'')+'</div>'+(known&&d.weak&&d.weak.length?'<div class=trow><span>Zayıf</span><b>'+d.weak.map(e=>elName(e)).join(', ')+'</b></div>':'')+(kb?'<div class=trow><span>Avlanan</span><b>'+kb.k+'</b></div>':'')+'<p class=mt>Tıkla: savaşa gir'+(x.lvl>=p.lvl+5?' — <span class=dn>çok güçlü!</span>':'')+'</p>'}
 case 'n':return '<div class=ttl>'+esc(x.n)+'</div><div class=tsub>'+(ROLEN[x.role]||'')+'</div><p>'+(ROLED[x.role]||'Konuşmak için tıkla.')+'</p><p class=mt>Tıkla: konuş</p>';
 case 'c':return '<div class=ttl>Sandık</div><p>İçinde altın, eşya ya da malzeme olabilir. Bazı sandıklar canlıdır…</p><p class=mt>Tıkla: aç</p>';
 case 'q':return '<div class=ttl>Bölge Geçidi</div><p>'+esc(x.label||'Diğer bölge')+'</p><p class=mt>Tıkla: geç</p>';
 case 'v':return x.k==='shrine'?'<div class=ttl style="color:'+x.S[3]+'">'+x.S[0]+'</div><p>5 dakika boyunca +%'+Math.round(x.S[2]*100)+' '+({atk:'saldırı',def:'savunma',xp:'tecrübe',gold:'altın'}[x.S[1]])+'.</p><p class=mt>Tıkla: kutsamayı al · '+Math.ceil(x.t)+' sn sonra kaybolur</p>':'<div class=ttl>Gezgin Tüccar</div><p>Nadir eşyalar satar, kısa süre kalır.</p><p class=mt>Tıkla: mallara bak · '+Math.ceil(x.t)+' sn</p>';
 case 'f':{const P=profGet('fish');return '<div class=ttl>Balık Noktası</div><p>Oltanı at, ibre yeşil alandayken çek.</p><div class=trow><span>Balıkçılık</span><b>Sv '+P.lv+'</b></div><p class=mt>Tıkla: balık tut</p>'}
 case 'g':{const K=NODEK[x.k],P=profGet(x.k);return '<div class=ttl style="color:'+K.c+'">'+(x.rich?'Zengin ':'')+K.n+'</div><div class=trow><span>Verir</span><b>'+K.mats[x.tier-1]+(x.rich?' ×3':'')+'</b></div><div class=trow><span>'+K.sk+'</span><b>Sv '+P.lv+'</b></div>'+(x.cd>0?'<p class=dn>Tükendi · '+Math.ceil(x.cd)+' sn</p>':'<p class=mt>Tıkla: topla</p>')}
 case 'z':return '<div class=ttl>Kadim Mühür</div><p>Bir bulmaca. Çözersen altın, mücevher ve tecrübe kazanırsın.</p><p class=mt>Tıkla: bulmacayı aç</p>';
 case 'w':return '<div class=ttl>Işınlanma Kapısı</div><p>Ziyaret ettiğin bölgelere ve kamplara ışınlanmanı sağlar.</p><p class=mt>Tıkla: ışınlan</p>'}
 return ''}
document.addEventListener('mousemove',e=>{if(G.scene!=='play'||!G.mouse||!G.mouse.over)return;if(e.target&&e.target.tagName!=='CANVAS')return;if(document.querySelector('.panel.open:not(#pFish)'))return;
 const o=G.mouse.over,h=mapTipHTML(o);if(!h)return;const t=$('tip');t.innerHTML='<div class="tipbox txt">'+h+'</div>';paintIcons(t);t.hidden=false;t.dataset.map=1;G._mtipO=o.o;posTip(e)},{passive:true});
setInterval(()=>{const t=$('tip');if(!t||!t.dataset.map)return;const o=G.mouse&&G.mouse.over;if(t.hidden||!o||o.o!==G._mtipO||G.scene!=='play'){t.hidden=true;delete t.dataset.map}},80);
// bildirim simgeleri: emoji yerine piksel ikon / sade glif
Object.assign(NTK.gob,{ic:pxi('coin')});
Object.assign(NTK.boss,{ic:pxi('skull')});
Object.assign(NTK.ach,{ic:pxi('star')});
Object.assign(NTK.rare,{ic:pxi('star')});
Object.assign(NTK.night,{ic:pxi('moon')});
Object.assign(NTK.dawn,{ic:pxi('sun')});
Object.assign(NTK.fish,{ic:'≈'});
Object.assign(NTK.rcp,{ic:'✎'});
Object.assign(NTK.rcpM,{ic:'✎'});
Object.assign(NTK.gather,{ic:'⚒'});
// savaş karolarına element ve hedef türü etiketi
{const _sm6=showMenu;showMenu=function(mode){_sm6.apply(this,arguments);const bt=G.bt,u=bt&&bt.pending&&bt.pending.u;if(!u||mode==='items')return;$('btCmd').querySelectorAll('.tile[data-bact^="sk:"]').forEach(b=>{const s=u.skills[+b.dataset.bact.slice(3)];if(!s)return;b.insertAdjacentHTML('beforeend','<i class="tel">'+(s.pow?ELIC[s.el||'phys']||'':s.heal?pxi('heart'):pxi('shield'))+'</i><i class="ttg">'+(s.tgt==='all'?'ALAN':s.tgt==='one'?'TEK':s.tgt==='self'?'KENDİ':'TAKIM')+'</i>')})}}
/* ---------- v5.4: piksel ölçeği (çerçeve kalınlığı tam piksel olsun) ---------- */
(function(){const set=()=>{const u=document.getElementById('ui');if(!u)return;const fs=parseFloat(getComputedStyle(u).fontSize)||14;document.documentElement.style.setProperty('--px',Math.max(2,Math.round(fs/7))+'px')};
 window.addEventListener('resize',set);setTimeout(set,50);setInterval(set,2000)})();
/* ---------- v5.5: bildirimler — üst ortada tek tek gelen piksel şerit ---------- */
const NQ=[];
let nBusy=0;
function notify(kind,t,s){const imp=['rare','boss','gob','inv','epic','fish','lvl','ach'].includes(kind);
 // aynı türden çok sayıda ardışık bildirim (ör. art arda seviye) tekine indirgenir
 const last=NQ[NQ.length-1];if(last&&last[0]===kind&&kind==='lvl'){last[1]=t;last[2]=s}else NQ.push([kind,t,s,imp]);
 while(NQ.length>4){const i=NQ.findIndex(x=>!x[3]);NQ.splice(i>=0?i:0,1)}
 if(!nBusy)nNext()}
function nNext(){if(!NQ.length){nBusy=0;return}nBusy=1;if(document.querySelector('.panel.open:not(#pFish)')){setTimeout(nNext,600);return}const it=NQ.shift();const [kind,t,s,imp]=it,ui=$('ui');if(!ui){nBusy=0;return}
 const K=NTK[kind]||NTK.info,d=document.createElement('div');d.className='ntr k-'+kind+(imp?' imp':'');d.style.setProperty('--nc',K.c);
 d.innerHTML='<i class="tl"></i><div class="np"><i class="ni">'+K.ic+'</i><div class="nt">'+(K.l?'<em>'+K.l+'</em>':'')+'<b>'+esc(String(t||'').replace(/^[★◉✦⚖☾☀☠⚔🐟]\s*/,''))+'</b>'+(s?'<small>'+esc(s)+'</small>':'')+'</div></div><i class="tr"></i>';
 ui.appendChild(d);paintIcons&&paintIcons(d);
 const life=(imp?3400:2300)*(NQ.length?.7:1);setTimeout(()=>{d.classList.add('out');setTimeout(()=>{d.remove();nNext()},300)},life)}
/* ---------- v5.6: Karakter paneli yeniden: düzenli yuvalar, sade önizleme, para birimleri, satış yok ---------- */
const CURD={'Güçlendirme Taşı':['mat_stone','Eşyaları demircide güçlendirmek (+1…+15) ve mücevher yuvası açmak için kullanılır. Yaratıklardan, sandıklardan ve görevlerden düşer.'],
 'Şans Tozu':['mat_dust','Güçlendirmede başarı şansını %10 artırır.'],'Koruma Tılsımı':['mat_charm','Başarısız güçlendirmede eşyanın kademe kaybetmesini önler.']};
{const _ri=renderInv;renderInv=function(){_ri.apply(this,arguments);try{const p=G.p;
 const eqc=s=>'<div class="eqs"><span>'+SLOTN[s]+'</span>'+itemCell(p.eq[s],'selq:'+s)+'</div>';
 $('eqL').innerHTML=['helm','chest','gloves','legs','boots'].map(eqc).join('');$('eqR').innerHTML=['weapon','offhand','ring','amulet'].map(eqc).join('');
 const s=G.selItem;let it=null;if(s){it=s.where==='eq'?p.eq[s.slot]:p.bag.find(x=>x.id===s.id)}
 const d=$('detail');d.hidden=!it;if(it)d.innerHTML=itemTipHTML(it)+'<div class="acts">'+(s.where==='bag'?'<button class="btn sm gold" data-act="equip:'+it.id+'"'+(canUse(it,p)?'':' disabled')+'>Kuşan</button>':'<button class="btn sm" data-act="unequip:'+it.slot+'">Çıkar</button>')+'</div>';
 const cur=k=>{const D=CURD[k];return '<span class="cur" data-tx="'+txa('<div class=ttl>'+k+'</div><p>'+D[1]+'</p><div class=tft><span>Elinde: '+(p.mats[k]||0)+'</span></div>')+'">'+icoHTML(matIcon(k),22)+'<b>'+fmtN(p.mats[k]||0)+'</b></span>'};
 $('potline').innerHTML='<div class="pl-pots">'+['hp','mp','cure','rev','elixir'].map(k=>'<span class="cur" data-tx="'+txa('<div class=ttl>'+POTN[k]+'</div><p>'+POTD[k]+'</p>')+'">'+icoHTML(POTICON[k],22)+'<b>'+p.pot[k]+'</b></span>').join('')+'</div>'+
  '<div class="pl-cur"><span class="cur gold" data-tx="'+txa('<div class=ttl>Altın</div><p>Eşya, iksir, tarif ve eğitim almak; tamir ve güçlendirme için.</p>')+'">'+pxi('coin')+'<b>'+fmtN(p.gold)+'</b></span>'+cur('Güçlendirme Taşı')+cur('Şans Tozu')+cur('Koruma Tılsımı')+'</div>'+
  '<button class="btn sm" data-act="sortbag">Sırala</button>';
 paintIcons&&paintIcons($('potline'))}catch(e){console.warn(e)}}}
async function drawPreview(){const p=G.p;await refreshPlayerSprite();const cv=$('prev'),c=cv.getContext('2d'),W=cv.width,H=cv.height;c.clearRect(0,0,W,H);c.imageSmoothingEnabled=false;
 // piksel kaide
 c.fillStyle='#0b0e16';c.fillRect(W/2-54,H-34,108,14);c.fillStyle='#232b42';c.fillRect(W/2-50,H-36,100,6);c.fillStyle='#34405e';c.fillRect(W/2-50,H-36,100,2);
 drawChar(c,p.ch,'walk',2,0,W/2,H-30,2.7,{})}
/* HUD: taş göstergesi kaldırıldı (envanterde), puan rozeti */
{const _ru=updHUD;if(typeof _ru==='function')updHUD=function(){_ru.apply(this,arguments);try{const pm=$('pmats');if(pm)pm.hidden=true;const b=$('ptsb'),p=G.p;if(b&&p){b.textContent='';b.dataset.tx='<div class=ttl>'+p.pts+' nitelik puanı</div><p>Güç, Çeviklik, Zeka ve Dayanıklılık arasında paylaştır.</p>';b.dataset.act='inv'}}catch(e){}}}
/* ---------- v5.6: savaş kartı alt satırı düzenli (element · hasar ······ hedef · maliyet) ---------- */
{const _sm7=showMenu;showMenu=function(mode){_sm7.apply(this,arguments);try{$('btCmd').querySelectorAll('.tile').forEach(b=>{if(b.querySelector('.tb'))return;const tb=document.createElement('span');tb.className='tb';
 const L=document.createElement('span');L.className='tbl';['.tel','.te'].forEach(q=>{const e=b.querySelector(':scope>'+q);if(e)L.appendChild(e)});
 const R=document.createElement('span');R.className='tbr';['.ttg','.tc'].forEach(q=>{const e=b.querySelector(':scope>'+q);if(e)R.appendChild(e)});
 tb.appendChild(L);tb.appendChild(R);b.appendChild(tb)})}catch(e){}}}
/* alt menü: açık pencereye karşılık gelen taş parlar */
setInterval(()=>{try{const map={inv:'pInv',skills:'pSkills',team:'pTeam',quest:'pQuest',map:'pMap',bes:'pBes',ach:'pAch',menu:'pMenu'};document.querySelectorAll('#bar .mdl').forEach(b=>{const id=map[b.dataset.act];b.classList.toggle('on',!!(id&&$(id)&&$(id).classList.contains('open')))})}catch(e){}},300);
/* ---------------- 1) AYARLAR ---------------- */
const SETD={music:AUD.vol.music,sfx:AUD.vol.sfx,mute:AUD.muted,zoom:1.25,ui:1,shake:1,helm:1,intro:1,wfx:1,dmgn:1};
let SET=Object.assign({},SETD);
try{Object.assign(SET,JSON.parse(localStorage.getItem('eld_settings')||'{}'))}catch(e){}
function setSave(){try{localStorage.setItem('eld_settings',JSON.stringify(SET))}catch(e){}}
function setApply(){AUD.vol.music=+SET.music;AUD.vol.sfx=+SET.sfx;if(AUD.cur)AUD.cur.volume=AUD.muted?0:AUD.vol.music;saveAudio();
 ZOOM=+SET.zoom||1.25;const u=$('ui');if(u)u.style.fontSize='max(8px,calc(.86cqw * '+(+SET.ui||1)+'))'}
setApply();
// ekran sarsıntısı ayarı: G.shake her karede ölçeklenir
setInterval(()=>{if(!+SET.shake)G.shake=0},50);
function setHTML(){const r=(id,l,min,max,st,v,fmt)=>'<div class="srow"><span>'+l+'</span><input type="range" min="'+min+'" max="'+max+'" step="'+st+'" value="'+v+'" data-set="'+id+'"><b id="sv_'+id+'">'+(fmt?fmt(v):v)+'</b></div>';
 const t=(id,l,v)=>'<div class="srow"><span>'+l+'</span><button class="chip'+(v?' sel':'')+'" data-act="settog:'+id+'">'+(v?'Açık':'Kapalı')+'</button></div>';
 const pc=v=>Math.round(v*100)+'%';
 return '<div class="sgrp"><h5>Ses</h5>'+r('music','Müzik',0,1,.05,SET.music,pc)+r('sfx','Efektler',0,1,.05,SET.sfx,pc)+t('mute','Tüm sesler',!AUD.muted)+'</div>'+
  '<div class="sgrp"><h5>Görüntü</h5>'+r('zoom','Kamera yakınlığı',1,1.6,.05,SET.zoom,v=>(+v).toFixed(2)+'×')+r('ui','Arayüz boyutu',.8,1.3,.05,SET.ui,pc)+t('shake','Ekran sarsıntısı',+SET.shake)+t('wfx','Hava efektleri',wxOn())+
  '<div class="srow"><span>Tam ekran</span><button class="chip" data-act="fullscr">'+(document.fullscreenElement?'Çık':'Geç')+'</button></div></div>'+
  '<div class="sgrp"><h5>Oyun</h5>'+t('helm','Kaskı göster',+SET.helm)+t('intro','Açılış sahnesi',+SET.intro)+'</div>'}
function openSettings(){let p=$('pSet');if(!p){p=document.createElement('div');p.id='pSet';p.className='panel';$('ui').appendChild(p)}
 p.innerHTML='<h3>Ayarlar<button class="xbtn" data-act="close:pSet">✕</button></h3><div class="sbody">'+setHTML()+'</div>';p.classList.add('open');
 p.querySelectorAll('input[data-set]').forEach(i=>i.oninput=()=>{SET[i.dataset.set]=+i.value;const b=$('sv_'+i.dataset.set);if(b)b.textContent=i.dataset.set==='zoom'?(+i.value).toFixed(2)+'×':Math.round(i.value*100)+'%';setApply();setSave()})}
/* ---------------- 5) EYLEM YÖNLENDİRME ---------------- */
{const _ri2=renderInv;renderInv=function(){_ri2.apply(this,arguments);try{const pl=$('potline');if(pl&&!pl.querySelector('[data-act="ward"]'))pl.insertAdjacentHTML('beforeend','<button class="btn sm" data-act="ward">Gardırop</button>')}catch(e){}}}
/* ---------------- 3) GÖRÜNÜMLER EŞYALARLA GELİR (gardırop parayla değil, bulunarak açılır) ---------------- */
// kask göster/gizle: envanterdeki kask yuvasının köşesinde
{const _ri=renderInv;renderInv=function(){const r=_ri.apply(this,arguments);try{const p=G.p;document.querySelectorAll('#pInv .eqs').forEach(e=>{const c=e.querySelector('[data-act="selq:helm"]');if(!c||e.querySelector('.helmeye'))return;
  e.style.position='relative';e.insertAdjacentHTML('beforeend','<button class="helmeye'+(p.showHelm===false?' off':'')+'" data-act="helmtog3" data-tx="'+(p.showHelm===false?'Kask gizli · göstermek için tıkla':'Kask görünür · gizlemek için tıkla')+'">'+(p.showHelm===false?'<svg viewBox="0 0 16 16"><path d="M1 8s3-5 7-5 7 5 7 5-3 5-7 5-7-5-7-5z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M2 14L14 2" stroke="currentColor" stroke-width="1.8"/></svg>':'<svg viewBox="0 0 16 16"><path d="M1 8s3-5 7-5 7 5 7 5-3 5-7 5-7-5-7-5z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="8" cy="8" r="2.3" fill="currentColor"/></svg>')+'</button>')})}catch(e){}return r}}
/* ---------------- 7) MARANGOZLUK: odunun kendi atölyesi ---------------- */
{const _ri=renderInv;renderInv=function(){const r=_ri.apply(this,arguments);try{document.querySelectorAll('#bag .mrow').forEach(e=>{const n=(e.querySelector('span')||{}).textContent;if(MATUSE[n]&&!e.dataset.tx)e.dataset.tx=n+' — '+MATUSE[n]})}catch(e){}return r}}
/* ---------------- 10) YETENEK İKONLARI: elle boyanmış büyü ikonları ---------------- */
{const _pi=paintIco;paintIco=function(cn,key){if(key&&key.startsWith('pi:')){const n=key.slice(3),c=cn.getContext('2d');c.clearRect(0,0,cn.width,cn.height);
  if(!piDraw(c,n,cn.width,cn.height)){delete cn.dataset.p;const im=piImg(n);const re=()=>{paintIcons($('ui'))};im.addEventListener('load',re,{once:true});im.addEventListener('error',()=>{piImg(n.replace(/-\d$/,'-1')).addEventListener('load',re,{once:true})},{once:true})}return}
 return _pi.apply(this,arguments)}}
// olay sesleri: nadir yaratık, goblin, tüccar, sunak
{const _n=notify;notify=function(kind,t,s){try{if(G.scene==='play'){const S={rare:['k2:rare',.55],gob:['k2:gob',.6],merch:['k2:bag',.6],shrine:['k:holy2',.55],boss:['k:roar2',.6]}[kind];
  if(S){sfx(S[0],S[1]);setTimeout(()=>sfx('k2:event',.45),350)}}}catch(e){}return _n.apply(this,arguments)}}
NTK.look={ic:'✦',c:'#e0a8ff',l:'GARDIROP'};
/* ---------------- 17) BÖLGE ATMOSFERLERİ: ortam sesi, müzik, element ve durum etkileri ---------------- */
// arayüz: bölge kutusunda atmosfer
{const _u=updHUD;updHUD=function(){const r=_u.apply(this,arguments);try{const z=$('zlv');if(z&&G.Z){let e=$('zatm');if(!e){e=document.createElement('div');e.id='zatm';z.parentNode.appendChild(e)}const A=atmo(),tx=A.n+' — '+atmoTxt();if(e.dataset.k!==tx){e.dataset.k=tx;e.textContent='◈ '+A.n;e.dataset.tx='Bölge atmosferi: '+tx}}}catch(e){}return r}}
/* ---------------- 22) HUD: saat minimapin üstünde, minimap yakınlaştırma, açıklamalı düğmeler, yeni görev paneli ---------------- */
function hudSetup(){const tr=$('tr'),ck=$('clock'),ring=tr&&tr.querySelector('.mmring');if(!tr||!ring)return;
 if(ck&&ck.parentNode!==tr||ck&&ck.nextElementSibling!==ring)tr.insertBefore(ck,ring);
 if(!ring.querySelector('.mmz')){ring.insertAdjacentHTML('beforeend','<div class="mmz"><button data-act="mmz:-1" data-tx="Yakınlaştır">+</button><button data-act="mmz:1" data-tx="Uzaklaştır">−</button></div>');
  $('mm').addEventListener('wheel',e=>{e.preventDefault();act('mmz:'+(e.deltaY>0?1:-1))},{passive:false})}
 const mb=tr.querySelector('.mmbtns');if(mb&&!mb._v63){mb._v63=1;mb.innerHTML=[['map','mat_map','Bölge Haritası','M','Bölgenin tamamı, yollar, kamp, görev hedefleri'],['bes','mat_horn','Yaratık Rehberi','B','Karşılaştığın yaratıklar, zayıflıkları ve ganimetleri'],['ach','h_crown_gold','Başarımlar','J','Kazandığın ve kazanabileceğin başarımlar'],['recall','orb_purple','Kampa Dön','H','3 saniye hareketsiz kal, kampa ışınlan']]
  .map(([a,ic,n,k,d])=>'<button class="rb2" data-act="'+a+'" data-tx="'+n+' ('+k+') — '+d+'">'+icoFill(ic)+'<em>'+k+'</em></button>').join('')}}
setInterval(()=>{try{if(G.scene==='play')hudSetup()}catch(e){}},500);
const QKIND={kill:'⚔',col:'✋',chest:'⬚',boss:'☠',talk:'✉'};
function renderTracker(){try{syncCol()}catch(e){}if(!G.p)return;const p=G.p,allQ=Object.keys(p.q).filter(id=>QS[id]&&!QS[id]._off),ids=allQ.filter(id=>QS[id].z===G.zi).slice(0,5),oth=allQ.filter(id=>QS[id].z!==G.zi).length;
 let h='<div class="trh"><b>Görevler</b><span>'+ids.length+(oth?' · +'+oth+' başka bölgede':'')+'</span></div>';
 if(!ids.length)h+='<div class="trq empty">'+(oth?'Bu bölgede görevin yok. ':'')+'Şehirde ve köylerde <b class="ex">!</b> işaretli kişilerle konuş.</div>';
 for(const id of ids){const q=QS[id],s=p.q[id],ok=qReady(id),k=Math.min(1,s.n/q.n);
  h+='<div class="trq'+(ok?' done':'')+'" data-act="quest"><i class="qk">'+(ok?'✓':QKIND[q.kind]||'◆')+'</i><div class="qb"><b>'+q.t+'</b><span>'+(ok?'Görevi veren kişiye dön':qShort(id))+'</span><div class="qbar"><i style="width:'+(k*100)+'%"></i><em>'+Math.min(s.n,q.n)+' / '+q.n+'</em></div></div></div>'}
 $('tracker').innerHTML=h}
// alt menü: gruplanmış, ikonlu, kısayol rozetli
const HUDM3=[['inv','Karakter','C','c_plate_iron'],['skills','Yetenekler','K','tome2'],['team','Takım','T','s_crusader'],'|',['quest','Görevler','L','mat_scroll'],['map','Harita','M','mat_map'],['bes','Yaratıklar','B','mat_horn'],['ach','Başarımlar','J','h_crown_gold'],'|',['recall','Kampa Dön','H','orb_purple'],['menu','Menü','Esc','ring_gold']];
function barSetup(){const b=$('bar');if(!b||b._v63)return;b._v63=1;b._v2=1;b.className='mnubar3';
 b.innerHTML=HUDM3.map(m=>m==='|'?'<span class="msep"></span>':'<button class="mb3'+(m[0]==='recall'?' rc':'')+'" data-act="'+m[0]+'" data-tx="'+m[1]+' ('+m[2]+')"><span class="mi">'+icoFill(m[3])+'</span><b>'+m[1]+'</b><em>'+m[2]+'</em></button>').join('')}
setInterval(()=>{try{barSetup();const map={inv:'pInv',skills:'pSkills',team:'pTeam',quest:'pQuest',map:'pMap',bes:'pBes',ach:'pAch',menu:'pMenu'};document.querySelectorAll('#bar .mb3').forEach(x=>{const id=map[x.dataset.act];x.classList.toggle('on',!!(id&&$(id)&&$(id).classList.contains('open')))})}catch(e){}},300);
/* ---------------- 24) BÖLGE HARİTASI: pusula gülü ve lejant ---------------- */
{const _dz=drawZoneMap;drawZoneMap=function(){const r=_dz.apply(this,arguments);try{const cv=$('zmap'),c=cv.getContext('2d'),W2=cv.width,H2=cv.height;
 // pusula
 const x=W2-58,y=58;c.save();c.translate(x,y);c.fillStyle='rgba(10,8,6,.55)';c.beginPath();c.arc(0,0,40,0,TAU);c.fill();c.strokeStyle='#c9a24b';c.lineWidth=1.5;c.beginPath();c.arc(0,0,34,0,TAU);c.stroke();
 for(let i=0;i<4;i++){c.save();c.rotate(i*Math.PI/2);c.fillStyle=i===0?'#e8504a':'#e8d8a8';c.beginPath();c.moveTo(0,-30);c.lineTo(6,0);c.lineTo(-6,0);c.closePath();c.fill();c.restore()}
 c.font='bold 11px Cinzel,serif';c.textAlign='center';c.fillStyle='#f0d48a';c.fillText('K',0,-38+4);c.restore();
 // lejant
 const L=[['#ffd04a','●','Kamp'],['#ffe27a','!','Görev'],['#e8c070','▣','Sandık'],['#9ad0ff','◆','Bulmaca'],['#7ac8ff','≈','Balık'],['#ff6a5a','☠','Boss'],['#c9a24b','➜','Geçit']];
 const lx=14,ly=H2-14-L.length*16;c.fillStyle='rgba(10,8,6,.72)';c.fillRect(lx-6,ly-16,104,L.length*16+12);c.strokeStyle='#6a5228';c.strokeRect(lx-6.5,ly-16.5,104,L.length*16+12);
 c.font='12px "Alegreya Sans",sans-serif';c.textAlign='left';L.forEach(([col,ic,n],i)=>{c.fillStyle=col;c.fillText(ic,lx,ly+i*16);c.fillStyle='#e8dcc0';c.fillText(n,lx+18,ly+i*16)})}catch(e){}return r}}
/* ---------------- 31) TAKIM / YOLDAŞLAR: canlı karakterler, diziliş sahnesi ---------------- */
const TSP={};
function allySp(id){if(TSP[id])return TSP[id].sp;const A=ALLY[id];TSP[id]={sp:null};preloadLook(A.look).then(()=>Promise.all(lookVids(A.look).map(v=>IMG[LPCSHEET(v)]&&IMG[LPCSHEET(v)].p))).then(()=>{TSP[id].sp=charSprite(A.look)}).catch(()=>{});return null}
const ROLEIC={'Şifacı':'✚','Kalkan':'⛨','Tank':'⛨','Büyücü':'✦','Okçu':'➶','Suikastçı':'⚔','Savaşçı':'⚔','Destek':'❖'};
{const _rt=renderTeam;renderTeam=function(){const p=G.p,tab=G.teamTab||'col';if(tab!=='col')return _rt.apply(this,arguments);
 const sl=allySlots(p);let h='<div class="tabs"><button class="tab on" data-act="teamtab:col">Yoldaşlar ('+Object.keys(p.allies).length+')</button><button class="tab" data-act="teamtab:pull">★ Yıldız Sunağı</button></div>';
 // diziliş sahnesi
 h+='<div class="tform"><div class="tfh"><b>Savaş Dizilişi</b><small>'+p.team.length+' / '+sl+' yuva'+(sl<3?' · Sv '+(sl<2?30:55)+'\'te yeni yuva':'')+'</small></div><div class="tslots">';
 h+='<div class="tslot hero"><canvas class="tanim" width="96" height="112" data-hero="1"></canvas><b>'+esc(p.name||'Kahraman')+'</b><small>Sen</small></div>';
 for(let i=0;i<Math.max(sl,p.team.length);i++){const id=p.team[i];if(id){const A=ALLY[id],r=A.rar||4;h+='<div class="tslot" style="--gc:'+GSTAR[r].c+'"><canvas class="tanim" width="96" height="112" data-ally2="'+id+'"></canvas><b style="color:'+GSTAR[r].c+'">'+A.n.split(' ')[0]+'</b><small>'+A.role+'</small><button class="tx" data-act="team:'+id+'" data-tx="Takımdan çıkar">✕</button></div>'}
  else h+='<div class="tslot empty"><i>+</i><small>Boş yuva</small></div>'}
 h+='</div></div>';
 if(p.lvl<GLVL)h+='<p class="tnote">Çağrılmış yoldaşlar Sv '+GLVL+'\'ten itibaren savaşa katılır.</p>';
 const f=G.teamF||0;h+='<div class="tabs sm">'+[[0,'Tümü'],[3,'3★'],[4,'4★'],[5,'5★'],[6,'6★']].map(([k,n])=>'<button class="tab'+(f===k?' on':'')+'" data-act="teamf:'+k+'">'+n+'</button>').join('')+'</div><div class="tgrid2">';
 const ids=Object.keys(p.allies).filter(id=>!f||(ALLY[id].rar||4)===f).sort((a,b)=>(p.team.includes(b)-p.team.includes(a))||((ALLY[b].rar||4)-(ALLY[a].rar||4))||((p.allies[b].asc||0)-(p.allies[a].asc||0)));
 if(!ids.length)h+='<p class="mt">Henüz yoldaşın yok. Yıldız Sunağı\'nda çağırma yap.</p>';
 for(const id of ids){const A=ALLY[id],on=p.team.includes(id),s=allyStats(id,p.lvl),a=p.allies[id],asc=a.asc||0,r=A.rar||4,c=ascCost(id,asc,p);
  h+='<div class="tc2 r'+r+(on?' on':'')+'" style="--gc:'+GSTAR[r].c+'"><div class="tcv"><canvas class="tanim" width="96" height="112" data-ally2="'+id+'"></canvas>'+(on?'<em>TAKIMDA</em>':'')+'</div><div class="tci"><h6 style="color:'+GSTAR[r].c+'">'+A.n+'</h6><div class="tst">'+starsHTML(id,a)+'</div>'+
   '<div class="trl"><span>'+(ROLEIC[A.role]||'◆')+' '+A.role+'</span>'+(A.el?'<span style="color:'+GEL[A.el][1]+'">'+pxi(A.el)+' '+GEL[A.el][0]+'</span>':'')+'</div>'+
   '<div class="tbar hp"><i style="width:'+Math.min(100,a.hp/s.maxHp*100)+'%"></i><span>Can '+fmtN(Math.round(a.hp))+' / '+fmtN(s.maxHp)+'</span></div><div class="tbar at"><span>Saldırı '+fmtN(s.atk)+'</span></div>'+
   '<div class="tsk">'+A.sk.map(k=>'<span class="'+(k.lv<=p.lvl?'':'lock')+'" data-tx="'+esc(k.n+' — '+(k.d||'')+(k.lv>p.lvl?' (Sv '+k.lv+')':''))+'">'+k.n+'</span>').join('')+'</div>'+
   '<div class="tbtns"><button class="btn sm'+(on?'':' gold')+'" data-act="team:'+id+'">'+(on?'Takımdan Çıkar':'Takıma Al')+'</button>'+(A.gacha?(asc>=GMAXASC?'<span class="ok">✦ Azami</span>':'<button class="btn sm" data-act="gasc:'+id+'"'+((a.cp||0)<c.cp||p.gold<c.gold?' disabled':'')+'>✦'+(asc+1)+' <small>'+(a.cp||0)+'/'+c.cp+' · '+fmtN(c.gold)+'</small></button>'):'')+'</div></div></div>'}
 $('teamBody').innerHTML=h+'</div>'}}
// canlı çizim döngüsü
setInterval(()=>{const P=$('pTeam');if(!P||!P.classList.contains('open'))return;const t=performance.now()/1000;
 P.querySelectorAll('canvas.tanim').forEach((cv,i)=>{const c=cv.getContext('2d');c.imageSmoothingEnabled=false;c.clearRect(0,0,96,112);
  // zemin
  c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(48,100,26,7,0,0,TAU);c.fill();
  const sp=cv.dataset.hero?(G.p.ch):allySp(cv.dataset.ally2);if(!sp)return;const hover=cv.closest(':hover');const anim=hover?'walk':'walk',fr=hover?1+Math.floor(t*9+i)%8:0;
  const bob=hover?0:Math.round(Math.sin(t*2+i)*1);drawChar(c,sp,anim,2,fr,48,104+bob,1.6,{})})},70);
/* ---------------- 34) ENVANTER: anatomik yuvalar, boş yuva silüetleri, dayanıklılık çubukları ---------------- */
const SLSIL={helm:'M5 11V7a5 5 0 0 1 10 0v4h-2V8H7v3z',amulet:'M4 3l6 7 6-7M10 10v2m-2 2a2 2 0 1 0 4 0a2 2 0 1 0-4 0',chest:'M5 3h3l2 2 2-2h3l3 4-3 2v8H5V9L2 7z',gloves:'M6 17V9l-2-3 2-1 2 3V3h2v5V2h2v6V3h2v8l2-2 1 2-3 6z',
 legs:'M5 2h10v6l-2 10h-3l-0-8-0 8H7L5 8z',boots:'M5 2h5v10l6 3v3H4v-4z',ring:'M10 5a5 5 0 1 0 0.01 0M10 8a2 2 0 1 0 .01 0',weapon:'M15 2l3 0 0 3-9 9 2 2-2 2-2-2-3 3-1-1 3-3-2-2 2-2 2 2z',offhand:'M10 2l7 3v5c0 5-4 7-7 8-3-1-7-3-7-8V5z'};
const silSVG=s=>'<svg viewBox="0 0 20 20" class="sil"><path d="'+SLSIL[s]+'"/></svg>';
function eqSlotHTML(p,s){const it=p.eq[s];let h='<div class="eq2'+(it?' has r'+it.rar:'')+'" data-slot="'+s+'">';
 h+=it?itemCell(it,'selq:'+s):'<div class="cell empty" data-act="selq:'+s+'" data-tx="'+SLOTN[s]+' · boş">'+silSVG(s)+'</div>';
 h+='<div class="eqi"><span class="eqn">'+SLOTN[s]+'</span>'+(it?'<b style="color:'+RAR[it.rar].c+'">'+esc(it.name)+(it.enh?' +'+it.enh:'')+'</b>':'<b class="emp">—</b>');
 if(it&&it.dur!=null&&it.mdur){const k=Math.max(0,it.dur/it.mdur);h+='<div class="dur2" data-tx="Dayanıklılık '+Math.ceil(it.dur)+' / '+it.mdur+(k<.25?' · demircide tamir ettir':'')+'"><i style="width:'+(k*100)+'%;background:'+(k>.5?'#6ac04a':k>.25?'#e0b040':'#e04a3a')+'"></i></div>'}
 return h+'</div></div>'}
{const _ri=renderInv;renderInv=function(){const r=_ri.apply(this,arguments);try{const p=G.p;
  $('eqL').innerHTML=['helm','amulet','chest','gloves'].map(s=>eqSlotHTML(p,s)).join('');
  $('eqR').innerHTML=['legs','boots','ring'].map(s=>eqSlotHTML(p,s)).join('');
  let b=$('eqB');if(!b){b=document.createElement('div');b.id='eqB';$('eqR').parentNode.appendChild(b)}b.innerHTML=['weapon','offhand'].map(s=>eqSlotHTML(p,s)).join('');
  // kask düğmesi yeni yuvaya
  const hs=document.querySelector('#eqL .eq2[data-slot="helm"]');if(hs&&!hs.querySelector('.helmeye'))hs.insertAdjacentHTML('beforeend','<button class="helmeye'+(p.showHelm===false?' off':'')+'" data-act="helmtog3" data-tx="'+(p.showHelm===false?'Kask gizli · göstermek için tıkla':'Kask görünür · gizlemek için tıkla')+'">'+(p.showHelm===false?'◌':'◉')+'</button>')
 }catch(e){}return r}}
setInterval(()=>{if(AMB2.name==='birds'||AMB2.name==='crickets'){AMB2.cyc=((AMB2.cyc||0)+1)%60;AMB2.gate=AMB2.cyc<22?1:AMB2.cyc<26?(26-AMB2.cyc)/4:AMB2.cyc>56?(AMB2.cyc-56)/4:0}else AMB2.gate=null},1000);
/* ---------- 8) YENİ DÜNYA OLAYLARI ---------- */
{const _mt=mapTipHTML;mapTipHTML=function(o){if(o.t==='v'&&o.o&&EVN[o.o.k]){const E=EVN[o.o.k];return '<div class=ttl style="color:'+E[1]+'">'+E[0]+'</div><p>'+E[2]+'</p><p class=mt>Tıkla: etkileş · '+Math.ceil(o.o.t)+' sn sonra kaybolur</p>'}return _mt.apply(this,arguments)}}
/* ---------- 3) MALZEME AÇIKLAMALARI ---------- */
{const _ri=renderInv;renderInv=function(){const r=_ri.apply(this,arguments);try{const p=G.p;
 if((G.invTab||'bag')!=='bag'){document.querySelectorAll('#bag .mrow').forEach(e=>{const sp=e.querySelector('span');if(!sp||e.querySelector('.mdesc'))return;const k=sp.textContent,D=matDesc(k);
  sp.innerHTML='<b>'+esc(k)+'</b><small class="mdesc">'+D.d+(D.src?' <i>Düşüren: '+esc(D.src)+'</i>':'')+(D.use?' <i>Kullanım: '+esc(D.use)+'</i>':'')+'</small>';e.removeAttribute('data-tx')})}
 else{const b=$('bag'),m=bagMax(p);if(b&&m<BAGMAXC){let x='';for(let i=0;i<Math.min(5,BAGMAXC-m);i++)x+='<div class="cell empty locked" data-tx="Kilitli yuva · Tüccardan Çanta Genişletme al">🔒</div>';b.insertAdjacentHTML('beforeend',x)}}
 // araç çubuğu: sekmelerin sağında
 const tabs=document.querySelector('#pInv .tabs');if(tabs){let tb=$('invtools');if(!tb){tb=document.createElement('div');tb.id='invtools';tabs.appendChild(tb)}
  tb.innerHTML='<span class="cap" data-tx="Çanta kapasitesi · tüccardan genişletilebilir">🎒 '+p.bag.length+'/'+bagMax(p)+'</span><button class="ib" data-act="sortbag" data-tx="Eşyaları türe ve nadirliğe göre sırala">⇅ Sırala</button><button class="ib" data-act="ward" data-tx="Gardırop: bulduğun görünümler">👘 Gardırop</button>'}
 const pl=$('potline');if(pl)pl.querySelectorAll('[data-act="sortbag"],[data-act="ward"],[data-act="sellall:0"]').forEach(x=>x.remove());
 // yemekler
 if(pl&&p.food){const fk=Object.keys(p.food).filter(k=>p.food[k]>0);if(fk.length&&!pl.querySelector('.pl-food'))pl.insertAdjacentHTML('beforeend','<div class="pl-food">'+fk.map(k=>'<button class="cur food" data-act="eat:'+esc(k)+'" data-tx="'+txa('<div class=ttl>'+k+'</div><p>'+foodDesc(k)+'</p><p class=mt>Tıkla: ye</p>')+'">🍲<b>'+p.food[k]+'</b></button>').join('')+'</div>')}
}catch(e){console.warn(e)}return r}}
/* ---------- 6) ETKİ PANELİ (harita + savaş) ---------- */
const STD={burn:'Her tur canının bir kısmını yakar.',poison:'Her tur zehir hasarı alır.',bleed:'Her tur kan kaybeder.',freeze:'Donmuş: sırasını kaçırır.',stun:'Sersem: sırasını kaçırır.',sleep:'Uyuyor: vurulana kadar hareket edemez.',blind:'Kör: saldırıları sık ıskalar.',
 atkup:'Saldırı gücü artar.',atkdn:'Saldırı gücü düşer.',defup:'Savunma artar, daha az hasar alır.',defdn:'Savunma düşer, daha çok hasar alır.',regen:'Her tur can yeniler.',haste:'Hız artar, sıra daha sık gelir.',slow:'Hız düşer, sıra geç gelir.',
 evade:'Saldırılardan kaçınma şansı artar.',taunt:'Düşmanlar bu birime saldırmak zorunda.',shield:'Gelen hasarın bir kısmını emer.',focus:'Sonraki yetenek daha güçlü.',critup:'Kritik vuruş şansı artar.',aoeup:'Alan hasarı artar.',pen:'Düşman zırhının bir kısmını yok sayar.',wet:'Islak: şimşekten fazla hasar alır, kolay donar.'};
const BUFIC={atk:'⚔',def:'🛡',xp:'✦',gold:'◉'};
const BUFTX={atk:'saldırı',def:'savunma',xp:'tecrübe',gold:'altın'};
const mmss=t=>{t=Math.max(0,Math.round(t));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
function mapBuffList(){const p=G.p,L=[];if(!p)return L;
 if(p.buff)L.push({ic:BUFIC[p.buff.k]||'✧',c:'#ffd27a',n:p.buff.n||'Kutsama',v:'+%'+Math.round(p.buff.v*100)+' '+(BUFTX[p.buff.k]||''),t:p.buff.t,src:'İksir, yemek ya da sunak'});
 try{if(G.Z&&typeof atmo==='function'){const A=atmo();L.push({ic:'◈',c:'#9fd8ff',n:A.n,v:atmoTxt(),src:'Bölge atmosferi (savaşta element ve durum etkilerini değiştirir)'})}}catch(e){}
 try{if(G.wx&&G.wx.k&&G.wx.k!=='clear'){const W=WX[G.wx.k];L.push({ic:W.ic,c:'#b8d8ff',n:W.n,v:wxFxTxt(),t:G.wx.t,src:'Hava durumu'})}}catch(e){}
 if(typeof isNight==='function'&&isNight())L.push({ic:'☾',c:'#c8b0ff',n:'Gece',v:'+%25 tecrübe · karanlık güçlenir · gece yaratıkları dolaşır',src:'Gün döngüsü'});
 if(p.mount&&!p.noRide)L.push({ic:'🐎',c:'#e8c48a',n:'Binekte',v:'+%'+Math.round(mountSpd(p)*100)+' yürüme hızı',src:'Binek (R ile in/bin)'});
 return L}
function buffChip(b){return '<div class="bch" style="--bc:'+b.c+'" data-tx="'+txa('<div class=ttl style="color:'+b.c+'">'+b.ic+' '+esc(b.n)+'</div><p>'+esc(b.v)+'</p><div class=tft><span>'+esc(b.src)+'</span>'+(b.t!=null?'<span>Kalan: '+mmss(b.t)+'</span>':'')+'</div>')+'"><i>'+b.ic+'</i>'+(b.t!=null?'<small>'+mmss(b.t)+'</small>':'')+'</div>'}
setInterval(()=>{try{if(!G.p||!$('hud'))return;let e=$('buffbar');if(!e){e=document.createElement('div');e.id='buffbar';e.className='hit';$('hud').appendChild(e)}
 const L=G.bt?[]:mapBuffList();const h=L.map(buffChip).join('');if(e._h!==h){e._h=h;e.innerHTML=h}e.hidden=!!G.bt||!L.length;
 // savaş paneli
 let b=$('btbuffs');const bt=G.bt;if(!bt){if(b)b.hidden=true;return}
 if(!b){b=document.createElement('div');b.id='btbuffs';b.className='hit';(document.getElementById('bt')||document.body).appendChild(b)}
 let s='<div class="bbh">Etkiler</div>';for(const u of bt.heroes){if(!u.alive)continue;const ks=Object.keys(u.st||{}).filter(k=>u.st[k]>0&&ST[k]);
  s+='<div class="bbu"><b>'+esc(u.name)+'</b><div class="bbl">'+(ks.length?ks.map(k=>'<span class="bst'+(BADST.includes(k)?' bad':'')+'" style="--bc:'+ST[k].c+'" data-tx="'+txa('<div class=ttl style="color:'+ST[k].c+'">'+ST[k].n+'</div><p>'+(STD[k]||'')+'</p><div class=tft><span>Kalan: '+u.st[k]+' tur</span></div>')+'">'+ST[k].n+' <em>'+u.st[k]+'</em></span>').join(''):'<span class="mt">—</span>')+'</div></div>'}
 const M=mapBuffList().filter(x=>x.ic!=='🐎');if(M.length)s+='<div class="bbu"><b>Ortam</b><div class="bbl">'+M.map(x=>'<span class="bst" style="--bc:'+x.c+'" data-tx="'+txa('<div class=ttl>'+x.ic+' '+esc(x.n)+'</div><p>'+esc(x.v)+'</p><div class=tft><span>'+esc(x.src)+'</span></div>')+'">'+x.ic+' '+esc(x.n)+'</span>').join('')+'</div></div>';
 if(b._h!==s){b._h=s;b.innerHTML=s}b.hidden=false}catch(e){}},400);
/* ---------- 8) SAVAŞ ÜST ÇUBUĞU ve SIRA PORTRELERİ ---------- */
setInterval(()=>{try{if(!G.bt)return;const s=$('spdBtn'),a=$('autoBtn'),n=document.querySelector('#btTop .sndBtn');
 if(s){const h='<i>⏩</i>×'+(G.speed||1);if(s._h!==h){s._h=h;s.innerHTML=h;s.dataset.tx='Savaş hızı (tıkla: ×1 / ×2 / ×3)';s.classList.toggle('on',(G.speed||1)>1)}}
 if(a){const h='<i>⚙</i>Oto '+(G.auto?'Açık':'Kapalı');if(a._h!==h){a._h=h;a.innerHTML=h;a.dataset.tx='Otomatik savaş: yapay zekâ senin yerine seçer'}}
 if(n){const off=/Kapal/.test(n.textContent)&&!n._h||n._off;}
}catch(e){}},300);
function ordPortrait(cv,u){const c=cv.getContext('2d'),W=cv.width;c.clearRect(0,0,W,W);c.imageSmoothingEnabled=false;
 if(u.side==='p'){const f=charFaceCanvas(u.ch,W);if(f)c.drawImage(f,0,0);return}
 const h1=Math.max(10,monH(u.d,1)),sc=Math.min(1.3,(W*.6)/h1);c.save();c.beginPath();c.arc(W/2,W/2,W/2,0,TAU);c.clip();drawMon(c,u.d,W/2,W/2+h1*sc*.48,sc,-1,{t:0});c.restore()}
/* ---------- 12) SANDIKLAR: keşfedilir, kilit açma becerisi, deneme hakkı, ödüle göre zorluk ---------- */
{const _mt=mapTipHTML;mapTipHTML=function(o){if(o.t==='c'&&o.o){const c=o.o,t=chTier(c),T=CHT[t];return '<div class=ttl style="color:'+T[1]+'">'+T[0]+'</div><div class=trow><span>Kilit zorluğu</span><b>'+'◆'.repeat(t+1)+'◇'.repeat(4-t)+'</b></div><div class=trow><span>Deneme hakkı</span><b>'+chTries(c)+' / 3</b></div><div class=trow><span>Kilit Açma</span><b>Sv '+profGet('lock').lv+'</b></div><p class=mt>Tıkla: kilidi aç. Ne kadar değerliyse o kadar zor.</p>'}return _mt.apply(this,arguments)}}
/* ---- dünya bulmacaları: mangallar ve parçalar ---- */
{const _mt=mapTipHTML;mapTipHTML=function(o){if(o.t==='v'&&o.o&&(o.o.k==='pzt'||o.o.k==='pzf'))return o.o.k==='pzt'?'<div class=ttl style="color:#ffb070">Sönmüş Mangal</div><p>Mühürdeki dizeye göre doğru sırada yak.</p><p class=mt>Tıkla: yak</p>':'<div class=ttl style="color:#9fe8c8">Rün Parçası</div><p class=mt>Tıkla: al</p>';return _mt.apply(this,arguments)}}
/* ---------- 2) GÖREV PANELİ: küçült / büyüt ---------- */
{const _rt=renderTracker;renderTracker=function(){const r=_rt.apply(this,arguments);try{const t=$('tracker');if(!t)return r;const p=G.p;const min=p&&p.trMin;t.classList.toggle('trmin',!!min);
 let b=t.querySelector('.trtog');if(!b){t.insertAdjacentHTML('afterbegin','<button class="trtog" data-act="trtog"></button>');b=t.querySelector('.trtog')}b.textContent=min?'▸':'▾';b.dataset.tx=min?'Görevleri göster':'Görevleri küçült'}catch(e){}return r}}
/* ---------- 7) KASABA HAYATI: halk, muhafızlar, hayvanlar ---------- */
{const _mt=mapTipHTML;mapTipHTML=function(o){if(o.t==='v'&&o.o){const e=o.o;if(e.k==='folk')return '<div class=ttl>'+e.n+'</div><p class=mt>Tıkla: konuş</p>';if(e.k==='animal')return '<div class=ttl>'+({cow:'İnek',sheep:'Koyun',pig:'Domuz',chicken:'Tavuk',llama:'Lama'}[e.a])+'</div>';if(e.k==='carv')return '<div class=ttl>Kervan</div><p>Mal: %'+Math.round(G.car?G.car.hp:0)+'</p>'}return _mt.apply(this,arguments)}}
/* ---------- 6) BÖLGE BOSSU VE SAHA BOSSLARI TEK SEFER, yerlerinde anıt ---------- */
{const _mt=mapTipHTML;mapTipHTML=function(o){if(o.t==='v'&&o.o&&o.o.k==='mon9')return '<div class=ttl style="color:#f0dca8">Zafer Anıtı</div><p>'+o.o.n+' burada yenildi. Bir daha geri dönmeyecek.</p>';return _mt.apply(this,arguments)}}
/* ---------- 4) ONAY PENCERESİ (yanlışlıkla satın almayı önler) ---------- */
function askConfirm(html,yes){let d=$('cf14');if(!d){d=document.createElement('div');d.id='cf14';$('ui').appendChild(d)}
 d.innerHTML='<div class="cfbox"><div class="cft">Emin misin?</div><div class="cfm">'+html+'</div><div class="cfb"><button class="btn ghost" data-cf="0">Vazgeç</button><button class="btn gold" data-cf="1">Onayla</button></div></div>';d.classList.add('open');
 d.onclick=e=>{const b=e.target.closest('[data-cf]');if(!b&&e.target!==d)return;e.stopPropagation();d.classList.remove('open');if(b&&b.dataset.cf==='1')yes()};blip(400)}
function confirmTwice(){return true}
/* ---------- 11) KERVAN: rastgele harita olayı ---------- */
{const _mt=mapTipHTML;mapTipHTML=function(o){if(o&&o.t==='v'&&o.o&&o.o.k==='carv'&&G.car){const C=G.car;return '<div class=ttl>Kervan</div><div class=trow><span>Yol</span><b>'+C.from+' → '+C.to+'</b></div><div class=trow><span>Mal</span><b>%'+Math.round(C.hp)+'</b></div><p class=mt>'+(C.mv?'Kendi yolunda ilerliyor.':'Haydutlar etrafını sardı.')+'</p>'}return _mt.apply(this,arguments)}}
/* ---------- 1) GEREKSİZ HARİTA SÜSLERİ: yarım variller, sandıklar, kütükler kalkar; mantarlar toplanabilir ---------- */
{const _mt=mapTipHTML;mapTipHTML=function(o){if(o&&o.t==='v'&&o.o&&o.o.k==='mush'){const M=MUSH[o.o.mk];return '<div class=ttl style="color:'+M[1]+'">'+M[0]+'</div><p class=mt>Tıkla: topla</p>'}return _mt.apply(this,arguments)}}
/* ---------- 2) MESLEK KADEMELERİ: bölgeye göre bakır → yıldız demiri; kademe için meslek seviyesi gerekir ---------- */
{const _mt=mapTipHTML;mapTipHTML=function(o){const h=_mt.apply(this,arguments);try{if(o&&o.t==='n'&&o.o){const n=o.o,need=TIERREQ[(n.tier||1)-1]||1,P=profGet(n.k);return h+'<div class=trow><span>Gerekli</span><b style="color:'+(P.lv>=need?'#7be07b':'#ff7a6a')+'">'+(PROFN[n.k]||'')+' '+need+'</b></div>'}}catch(e){}return h}}
/* ---------- girişler ---------- */
{const _mt=mapTipHTML;mapTipHTML=function(o){if(o&&o.t==='v'&&o.o&&o.o.k==='dgent'){const e=o.o,cd=dgCdLeft(e.id),dn=(G.p.dgDone||{})[e.id]||0;return '<div class=ttl style="color:#ffb070">⛫ '+e.name+' '+DGROMAN[e.tier]+'</div><div class=trow><span>Seviye</span><b>'+e.lv+'</b></div><div class=trow><span>Zorluk</span><b>'+['Zor','Çok zor','Ölümcül'][e.tier]+'</b></div><div class=trow><span>Temizlendi</span><b>'+dn+' kez</b></div><p>Odalar, tuzaklar, mühürlü kapılar ve en dipte bir zindan efendisi.</p><p class=mt>'+(cd?'Yeniden açılmasına '+Math.ceil(cd/60000)+' dk':'Tıkla: içeri gir')+'</p>'}return _mt.apply(this,arguments)}}
/* ==== Eldoria 7.4.1: tek tarz piksel ikonlar (7Soul, CC0) — yetenek, ağaç, eşya, iksir, malzeme ==== */
{const _pi=paintIco;paintIco=function(cn,key){try{const n=r7(key);if(n&&ic7Draw(cn,n))return}catch(e){}return _pi.apply(this,arguments)}}
