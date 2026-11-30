'use strict';
/* ================= Arayüz v4 ================= */
function setT(id,v){const el=$(id);if(el&&el._v!==v){el._v=v;el.textContent=v}}
function setH(id,v){const el=$(id);if(el&&el._h!==v){el._h=v;el.innerHTML=v}}
function setW(id,pct){const el=$(id),v=Math.round(cl(pct,0,100)*10)/10+'%';if(el&&el._v!==v){el._v=v;el.style.width=v}}
function toast(m,html){const d=document.createElement('div');d.className='toast';if(html)d.innerHTML=m;else d.textContent=m;const T=$('toasts');T.appendChild(d);while(T.children.length>4)T.firstChild.remove();setTimeout(()=>d.remove(),3200);if(G.p&&G.scene==='play')feed(html?m:esc(m))}
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const txa=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function feed(m,imp){const F=$('feed');if(!F)return;const d=document.createElement('div');d.className='fl'+(imp?' imp':'');d.innerHTML=m;F.appendChild(d);while(F.children.length>7)F.firstChild.remove();setTimeout(()=>d.classList.add('old'),12000)}
function banner(t,s){const b=$('banner');$('bnT').textContent=t;$('bnS').textContent=s||'';b.classList.remove('show');void b.offsetWidth;b.classList.add('show')}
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
let PAINTQ=false;new MutationObserver(()=>{if(PAINTQ)return;PAINTQ=true;requestAnimationFrame(()=>{PAINTQ=false;paintIcons($('ui'))})}).observe($('ui'),{childList:true,subtree:true});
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
function skillTip(id){const p=G.p,s=SKX[id];if(!s)return '';const r=p.sk[id]||0;return '<div class="tipbox"><div class="tnm" style="color:'+(EL[s.el]&&s.pow?EL[s.el].c:'#f0d48e')+'">'+s.n+(r?' <small>Kademe '+r+'/'+SKRANK+'</small>':'')+'</div><div>'+s.d+'</div><div class="mt">'+skDesc(s,r||1)+'</div><div class="mt">Sv '+s.lv+' · '+s.cost+' '+CLS[p.cls].res+'</div></div>'}
function skDesc(s,r){const m=skRankMul(r),a=[];if(s.pow)a.push('Güç ×'+(s.pow*m).toFixed(2)+(s.hits>1?' ×'+s.hits+' vuruş':''));if(s.tgt==='all')a.push('tüm düşmanlar');if(s.heal)a.push('İyileştirme ×'+(s.heal*m).toFixed(1));if(s.st)a.push(s.st.map(x=>ST[x[0]].n+' %'+Math.round(x[1]*100)).join(', '));if(s.buff)a.push(s.buff.map(b=>ST[b[0]].n).join(', '));if(s.revive)a.push('diriltir');if(s.mpgain)a.push('+%'+Math.round(s.mpgain*100)+' kaynak');if(s.bonus)a.push('<b class="cmb">KOMBO: '+ST[s.bonus[0]].n+' hedefe ×'+s.bonus[1]+'</b>');if(s.det)a.push('<b class="cmb">PATLAT: '+ST[s.det[0]].n+' (tur başı +%'+Math.round(s.det[1]*100)+')</b>');if(s.exec)a.push('<b class="cmb">İNFAZ: can <%'+Math.round(s.exec*100)+' ×2</b>');if(s.pierce)a.push('zırh deler %'+Math.round(s.pierce*100));return a.join(' · ')}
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
async function drawPreview(){const p=G.p;await refreshPlayerSprite();const c=$('prev').getContext('2d'),W=$('prev').width,H=$('prev').height;c.clearRect(0,0,W,H);
 const g=c.createRadialGradient(W/2,H*.62,10,W/2,H*.62,W*.55);g.addColorStop(0,'rgba(201,162,75,.28)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(W/2,H-28,46,12,0,0,TAU);c.fill();
 const r=maxRarity(p),eg=enhGlow(maxEnh(p));drawChar(c,p.ch,'walk',2,0,W/2,H-24,2.7,{glow:eg||(r>=4?RAR[r].c:null),glowB:12})}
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
/* ---- Av işaretleri: nadir, goblin, sunak, tüccar ---- */
function hunts(){const L=[];if(!G.p||G.scene!=='play'&&G.scene!=='battle')return L;
 for(const e of G.enemies){if(e.dead)continue;if(e.d.rare)L.push({k:'rare',x:e.x,y:e.y,n:e.d.n.split(',')[0],c:'#d8a0ff',ic:'★'});else if(e.evt)L.push({k:'gob',x:e.x,y:e.y,n:'Hazine Goblini',c:'#ffd24a',ic:'◉',t:G.evtGob&&G.evtGob.e===e?G.evtGob.t:null});else if(e.d.wb&&e.seen)L.push({k:'wb',x:e.x,y:e.y,n:e.d.n.split(',')[0],c:'#ff5a5a',ic:'☠'})}
 if(G.inv)L.push({k:'inv',x:G.inv.x,y:G.inv.y,n:'İstila: '+G.inv.rn+' ('+G.inv.kills+'/'+G.inv.need+(G.inv.cmd?' · KOMUTAN':'')+')',c:'#ff5a4a',ic:'⚔',t:G.inv.t});
 for(const ev of G.events)if(ev.t>0&&!ev.pzo&&ev.k!=='mush'){const E9=typeof EVN!=='undefined'&&EVN[ev.k];L.push({k:ev.k,x:ev.x,y:ev.y,n:E9?E9[0].slice(2):ev.k==='shrine'?ev.S[0]:'Gezgin Tüccar',c:E9?E9[1]:ev.k==='shrine'?ev.S[3]:'#6cd06c',ic:E9?E9[0][0]:ev.k==='shrine'?'✦':'⚖',t:ev.t})};return L}
const ARW=['→','↘','↓','↙','←','↖','↑','↗'];
function renderHunt(){const el=$('hunt');if(!el)return;const L=G.scene==='play'?hunts():[];if(!L.length){if(el.innerHTML)el.innerHTML='';el.hidden=true;return}el.hidden=false;const P=G.p;
 el.innerHTML=L.map(h=>{const dx=h.x-P.x,dy=h.y-P.y,d=Math.hypot(dx,dy),o=Math.round(Math.atan2(dy,dx)/(Math.PI/4));return '<div class="hn" data-act="map" style="--hc:'+h.c+'"><b>'+h.ic+'</b><span>'+h.n+'</span><em>'+ARW[(o+8)%8]+' '+Math.round(d/32)+' m'+(h.t!=null?' · '+Math.ceil(h.t)+' sn':'')+'</em></div>'}).join('')}
function renderTracker(){syncCol();
 if(!G.p)return;const p=G.p,allQ=Object.keys(p.q),ids=allQ.filter(id=>QS[id].z===G.zi).slice(0,5),oth=allQ.filter(id=>QS[id].z!==G.zi).length;let h='';
 if(ids.length){h='<h4>GÖREVLER</h4>'+ids.map(id=>{const q=QS[id],s=p.q[id],ok=qReady(id);return '<div class="tq'+(ok?' done':'')+'"><b>'+q.t+'</b><span>'+(ok?'✓ Teslim et':qShort(id)+' '+Math.min(s.n,q.n)+'/'+q.n)+'</span><i style="width:'+Math.min(100,s.n/q.n*100)+'%"></i></div>'}).join('')+(oth?'<div class="tq oth"><span class="mt">+'+oth+' görev başka bölgelerde (L)</span></div>':'')}
 else h='<h4>GÖREVLER</h4><div class="tq"><span class="mt">'+(oth?oth+' görevin başka bölgelerde (L). ':'')+'Kamptaki ! işaretli kişilerle konuş.</span></div>';
 $('tracker').innerHTML=h;
}
/* ---- NPC ---- */
const ROLEN={craft:'Zanaatkâr',rift:'Kadim Kapılar',bounty:'Ödül Panosu',quest:'Görev Veren',shop:'Tüccar',smith:'Demirci',side:'Gezgin',lore:'Bilge',ally:'Yoldaş Adayı',trainer:'Yetenek Ustası'};
function renderNpc(){
 const n=G.openNpc,p=G.p,B=$('npcBody');if(!n)return;
 $('npcName').innerHTML=n.n+' <small class="mt">'+(ROLEN[n.role]||'')+'</small>';{const pc=$('npcPor'),g=pc.getContext('2d');g.clearRect(0,0,pc.width,pc.height);const f=n.ch&&charFaceCanvas(n.ch,pc.width);if(f)g.drawImage(f,0,0)}
 let h='<p class="say">“'+n.hi+'”</p>';
 if(n.quests||n.role==='ally'){
  let any=false;
  if(n.role==='ally'&&p.allies[n.ally])h+='<p class="ok">'+n.n+' artık yoldaşın. Takım ekranından savaşa alabilirsin.</p>';
  (n.quests||[]).forEach(id=>{const q=QS[id],s=p.q[id];
   if(s){any=true;h+=qCard(id,'<button class="btn sm" data-act="turn:'+id+'"'+(qReady(id)?'':' disabled')+'>Görevi Teslim Et</button>')}
   else if(qAvail(id)){any=true;h+=qCard(id,'<button class="btn sm" data-act="acc:'+id+'">Görevi Kabul Et</button>')}
   else if(!p.qdone.includes(id)&&(!q.pre||p.qdone.includes(q.pre))&&p.lvl<q.min){any=true;h+='<div class="qcard lock"><h6>🔒 '+q.t+'</h6><p class="mt">“Bu iş için henüz hazır değilsin. <b>Seviye '+q.min+'</b> ol, sonra gel.”</p></div>'}
  });
  if(!any&&!(n.role==='ally'&&p.allies[n.ally]))h+='<p class="mt">'+(n.quests&&n.quests.every(id=>p.qdone.includes(id))?'Bu bölgede benim için yapacağın bir şey kalmadı. Yolun açık olsun.':'Önceki işlerini bitir, sonra tekrar gel.')+'</p>';
 }
 if(n.role==='shop')h+=shopHTML();
 else if(n.role==='smith')h+=smithHTML();
 else if(n.role==='trainer')h+=trainerHTML();
 else if(n.role==='bounty')h+=bountyHTML();
 else if(n.role==='rift')h+=riftBody();
 else if(n.role==='craft')h+=craftHTML();
 B.innerHTML=h;
}
function potPrice(k){const pp=12+G.Z.lv[0]*5;return {hp:pp,mp:pp,cure:Math.round(pp*.8),rev:pp*5,elixir:pp*30}[k]}
function shopHTML(){
 const p=G.p,T={al:'Satın Al',sat:'Eşya Sat',mal:'Malzeme Sat',bin:'🐎 Binekler'};let h='<div class="tabs">'+Object.keys(T).map(t=>'<button class="tab'+((G.shopTab||'al')===t?' on':'')+'" data-act="shoptab:'+t+'">'+T[t]+'</button>').join('')+'</div>';
 const tab=G.shopTab||'al';
 if(tab==='al'){
  h+='<div class="shoplist">';['hp','mp','cure','rev','elixir'].forEach(k=>{const pr=potPrice(k);h+='<div class="shoprow">'+icoHTML(POTICON[k],32)+'<div class="sn"><b>'+POTN[k]+'</b><small class="mt">Sende: '+p.pot[k]+'</small></div><button class="btn sm" data-act="buyp:'+k+':'+pr+'"'+(p.gold<pr?' disabled':'')+'>'+fmtN(pr)+'</button></div>'});
  G.shop.forEach((it,i)=>{h+='<div class="shoprow">'+itemCell(it,'x')+'<div class="sn"><b style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</b><small class="mt">Sv '+it.req+' · '+SLOTN[it.slot]+'</small></div><button class="btn sm" data-act="buy:'+i+'"'+(p.gold<it.price?' disabled':'')+'>'+fmtN(it.price)+'</button></div>'});
  const rr=(12+G.Z.lv[0]*5)*4;h+='</div><div class="shopfoot"><button class="btn sm ghost" data-act="reroll"'+(p.gold<rr?' disabled':'')+'>Yeni mallar getir ('+fmtN(rr)+')</button></div>';
 }else if(tab==='bin'){h+=mountHTML();
 }else if(tab==='sat'){
  const S=G.sellSel=G.sellSel||new Set();for(const id of [...S])if(!p.bag.find(x=>x.id===id))S.delete(id);
  let sum=0;p.bag.forEach(it=>{if(S.has(it.id))sum+=sellPrice(it)});
  h+='<div class="sellq"><span class="mt">Hızlı seç:</span>'+[['r0','Sıradan'],['r1','≤ Kaliteli'],['r2','≤ Nadir'],['cls','Başka sınıf'],['worse','Kuşandığımdan kötü'],['all','Tümü'],['none','Temizle']].map(q=>'<button class="chipb" data-act="sselq:'+q[0]+'">'+q[1]+'</button>').join('')+'</div>';
  h+='<div class="shoplist sellist">';if(!p.bag.length)h+='<p class="mt">Çantan boş.</p>';
  p.bag.forEach(it=>{const on=S.has(it.id);h+='<div class="shoprow selr'+(on?' on':'')+'" data-act="ssel:'+it.id+'"><i class="chk"></i>'+itemCell(it,'ssel:'+it.id)+'<div class="sn"><b style="color:'+RAR[it.rar].c+'">'+esc(it.name)+(it.enh?' +'+it.enh:'')+'</b><small class="mt">'+RAR[it.rar].n+' · '+SLOTN[it.slot]+(canUse(it,p)?'':' · başka sınıf')+'</small></div><b class="gold">+'+fmtN(sellPrice(it))+'</b></div>'});
  h+='</div><div class="shopfoot sellbar"><span>Seçili: <b>'+S.size+'</b> eşya · <b class="gold">+'+fmtN(sum)+' altın</b></span><button class="btn gold" data-act="sselgo"'+(S.size?'':' disabled')+'>Seçilenleri Sat</button></div>';
 }else{const ks=Object.keys(p.mats).filter(k=>p.mats[k]>0&&!/Güçlendirme|Tılsım|Şans|Yıldız Kristali|Şeref Nişanı/.test(k)&&!(typeof gemParse==='function'&&gemParse(k)));
  const M=G.matSel=G.matSel||new Set();for(const k of [...M])if(!ks.includes(k))M.delete(k);let sum=0;M.forEach(k=>sum+=matPrice(k)*p.mats[k]);
  h+='<div class="sellq"><span class="mt">Hızlı seç:</span>'+[['fish','Balıklar'],['drop','Yaratık ganimeti'],['all','Tümü'],['none','Temizle']].map(q=>'<button class="chipb" data-act="mselq:'+q[0]+'">'+q[1]+'</button>').join('')+'</div>';
  h+='<div class="shoplist sellist">';if(!ks.length)h+='<p class="mt">Satılık malzemen yok.</p>';
  ks.forEach(k=>{const v=matPrice(k),on=M.has(k);h+='<div class="shoprow selr'+(on?' on':'')+'" data-act="msel:'+k+'"><i class="chk"></i>'+icoHTML(matIcon(k),28)+'<div class="sn"><b>'+k+'</b><small class="mt">×'+p.mats[k]+' · tanesi '+v+'</small></div><b class="gold">+'+fmtN(v*p.mats[k])+'</b></div>'});
  h+='</div><div class="shopfoot sellbar"><span>Seçili: <b>'+M.size+'</b> tür · <b class="gold">+'+fmtN(sum)+' altın</b></span><button class="btn gold" data-act="mselgo"'+(M.size?'':' disabled')+'>Seçilenleri Sat</button></div><p class="mt small">Not: Mücevherler ve basma malzemeleri burada listelenmez, yanlışlıkla satılmaz.</p>'}
 return h;
}
function sellSelAct(k,v){const p=G.p,S=G.sellSel=G.sellSel||new Set(),M=G.matSel=G.matSel||new Set();
 if(k==='ssel'){S.has(v)?S.delete(v):S.add(v);blip(500)}
 else if(k==='sselq'){const safe=it=>{if(it.enh||it.unique||it.rar>3)return false;const d=upDelta(it);return !(canUse(it,p)&&d!=null&&d>0)};
  if(v==='none')S.clear();else p.bag.forEach(it=>{let ok=false;if(v==='all')ok=true;else if(v==='r0')ok=it.rar===0;else if(v==='r1')ok=it.rar<=1;else if(v==='r2')ok=it.rar<=2;else if(v==='cls')ok=!canUse(it,p);else if(v==='worse'){const d=upDelta(it);ok=canUse(it,p)&&d!=null&&d<=0}if(ok&&(v==='all'||safe(it)))S.add(it.id)})}
 else if(k==='sselgo'){let g=0,n=0,gl=[];p.bag=p.bag.filter(it=>{if(S.has(it.id)){g+=sellPrice(it);n++;gl.push(...stripGems(it));return false}return true});gemNote(gl);S.clear();G.selItem=null;if(n){p.gold+=g;sfx('gold');goldBurst&&goldBurst(g);toast(n+' eşya satıldı · +'+fmtN(g)+' altın');saveGame()}}
 else if(k==='msel'){M.has(v)?M.delete(v):M.add(v);blip(500)}
 else if(k==='mselq'){if(v==='none')M.clear();else Object.keys(p.mats).forEach(m=>{if(!(p.mats[m]>0)||/Güçlendirme|Tılsım|Şans|Yıldız Kristali|Şeref Nişanı/.test(m)||(typeof gemParse==='function'&&gemParse(m)))return;const fish=fishPrice(m)>0;if(v==='all'||(v==='fish'&&fish)||(v==='drop'&&!fish&&!(typeof NODEK!=='undefined'&&JSON.stringify(NODEK).includes(m))))M.add(m)})}
 else if(k==='mselgo'){let g=0,n=0;M.forEach(m=>{const c=p.mats[m]||0;if(c){g+=matPrice(m)*c;n+=c;p.mats[m]=0}});M.clear();if(n){p.gold+=g;sfx('gold');goldBurst&&goldBurst(g);toast(n+' malzeme satıldı · +'+fmtN(g)+' altın');saveGame()}}
 refreshUI()}
const matPrice=k=>fishPrice(k)||Math.round(((MAT[k]&&MAT[k].v)||2)*6);
function smithHTML(){
 const p=G.p,stones=p.mats['Güçlendirme Taşı']||0,charm=p.mats['Koruma Tılsımı']||0,dust=p.mats['Şans Tozu']||0;
 let h='<div class="tabs">'+['bas','muc','tamir','mal'].map(t=>'<button class="tab'+((G.smithTab||'bas')===t?' on':'')+'" data-act="smithtab:'+t+'">'+{bas:'Basma (+15)',muc:'◆ Mücevher',tamir:'Tamir',mal:'Malzeme Al'}[t]+'</button>').join('')+'</div>';
 const tab=G.smithTab||'bas';
 if(tab==='bas'){
  h+='<p class="mt">Her basma +7% (+10\'dan sonra +10%) güç verir. +7 ve üstünde başarısızlık eşyayı 1 kademe düşürür, <b>Koruma Tılsımı</b> bunu engeller. <b>Şans Tozu</b> +%10 şans.</p>';
  h+='<div class="smat">'+icoHTML('mat_orb',22)+' Güçlendirme Taşı ×'+stones+' · '+icoHTML('n_cross_gold_red',22)+' Koruma Tılsımı ×'+charm+' · '+icoHTML('mat_silk',22)+' Şans Tozu ×'+dust+'</div>';
  h+='<label class="chk"><input type="checkbox" data-act="enhopt:prot"'+(G.enhProt?' checked':'')+'> Tılsım kullan</label> <label class="chk"><input type="checkbox" data-act="enhopt:dust"'+(G.enhDust?' checked':'')+'> Toz kullan</label><div class="shoplist">';
  SLOTS.map(s=>p.eq[s]).filter(Boolean).concat(p.bag.filter(it=>it.rar>=1)).forEach(it=>{const c=enhCost(it),ns=enhStones(it),ch=enhChance(it,G.enhDust&&dust>0),mx=it.enh>=ENHMAX;
   h+='<div class="shoprow">'+itemCell(it,'x')+'<div class="sn"><b style="color:'+RAR[it.rar].c+'">'+esc(it.name)+(it.enh?' +'+it.enh:'')+'</b><small class="mt">'+(mx?'Azami seviye':'Şans %'+Math.round(ch*100)+' · '+ns+' taş'+(it.enh>=7?' · <span class="dn">düşebilir</span>':''))+'</small></div><button class="btn sm" data-act="enh:'+it.id+'"'+(mx||p.gold<c||stones<ns?' disabled':'')+'>'+(mx?'MAKS':fmtN(c))+'</button></div>'});
  h+='</div>';
 }else if(tab==='muc'){h+=gemHTML()
 }else if(tab==='tamir'){
  const all=SLOTS.map(s=>p.eq[s]).filter(it=>it&&it.dur<it.mdur);const tot=all.reduce((a,it)=>a+repairCost(it),0);
  h+='<p class="mt">Eşyalar her savaşta aşınır, yenilgide çok daha fazla. Kırık eşya hiçbir değer vermez.</p><div class="shoplist">';
  if(!all.length)h+='<p class="ok">Tüm kuşandıkların sağlam.</p>';
  all.forEach(it=>{h+='<div class="shoprow">'+itemCell(it,'x')+'<div class="sn"><b style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</b><small class="'+(broken(it)?'dn':'mt')+'">'+it.dur+' / '+it.mdur+'</small></div><button class="btn sm" data-act="repair:'+it.id+'"'+(p.gold<repairCost(it)?' disabled':'')+'>'+fmtN(repairCost(it))+'</button></div>'});
  h+='</div>'+(all.length?'<button class="btn" data-act="repairall"'+(p.gold<tot?' disabled':'')+'>Hepsini Tamir Et ('+fmtN(tot)+')</button>':'');
 }else{const lv=G.Z.lv[0];const M=[['Güçlendirme Taşı',60+lv*14],['Şans Tozu',150+lv*30],['Koruma Tılsımı',600+lv*120]];h+='<div class="shoplist">';
  M.forEach(([k,pr])=>{h+='<div class="shoprow">'+icoHTML(matIcon(k),28)+'<div class="sn"><b>'+k+'</b><small class="mt">Sende ×'+(p.mats[k]||0)+'</small></div><button class="btn sm" data-act="buymat:'+k+':'+pr+'"'+(p.gold<pr?' disabled':'')+'>'+fmtN(pr)+'</button></div>'});h+='</div><p class="mt">Taşlar yaratıklardan da düşer (elit ve bosslardan daha sık).</p>'}
 return h;
}
/* ---- Yetenek Ustası ve sınıf görevleri ---- */
function classSkills(p){return SK[p.cls].filter(s=>s.group==='base'||s.group===p.sub||(p.awk&&s.group===p.sub+'_awk'))}
function trainerHTML(){
 const p=G.p;let h='';
 h+=classQuestHTML();
 h+='<h5>Öğrenilebilir Yetenekler</h5><p class="mt">Yetenekleri altınla öğren, kademesini yükselt (her kademe +%12 güç). Savaşa götüreceklerini Yetenekler (K) ekranından seç.</p><div class="shoplist">';
 for(const s of classSkills(p)){const r=p.sk[s.id]||0,mx=r>=SKRANK,pr=skPrice(s,r),lock=p.lvl<s.lv+(r?r*4:0);
  h+='<div class="shoprow" data-skt="'+s.id+'">'+icoHTML(skillIcon(s,CLS[p.cls].style),32)+'<div class="sn"><b style="color:'+(EL[s.el]&&s.pow?EL[s.el].c:'#f0d48e')+'">'+s.n+(r?' <small>K'+r+'</small>':'')+'</b><small class="mt">Sv '+(s.lv+(r?r*4:0))+' · '+skDesc(s,Math.max(1,r))+'</small></div>'+
   (mx?'<span class="ok">Ustalaştın</span>':'<button class="btn sm" data-act="learn:'+s.id+'"'+(lock||p.gold<pr?' disabled':'')+'>'+(r?'Geliştir ':'Öğren ')+fmtN(pr)+'</button>')+'</div>'}
 h+='</div><h5>Pasif Yetenekler</h5><div class="shoplist">';
 for(const s of Object.values(PSX).filter(x=>x.cls===p.cls).sort((a,b)=>a.lv-b.lv)){const has=p.ps[s.id],pr=psPrice(s);h+='<div class="shoprow">'+icoHTML('ring_purple',28)+'<div class="sn"><b style="color:#d8b0ff">'+s.n+'</b><small class="mt">Sv '+s.lv+' · '+s.d+'</small></div>'+(has?'<span class="ok">Öğrenildi</span>':'<button class="btn sm" data-act="learnps:'+s.id+'"'+(p.lvl<s.lv||p.gold<pr?' disabled':'')+'>Öğren '+fmtN(pr)+'</button>')+'</div>'}
 return h+'</div>';
}
function classQuestHTML(){
 const p=G.p,c=p.cq;let h='';
 if(!p.sub){
  if(p.lvl<30)return '<div class="qcard lock"><h6>🔒 Sınıf Ustalığı</h6><p class="mt">Seviye 30 olduğunda sana sınıfının iki gizli yolunu göstereceğim.</p></div>';
  if(!c)return '<div class="qcard new"><h6>Sınıf Ustalığı: Yolun Başlangıcı</h6><p>Bir '+CLS[p.cls].name+' ancak kanıtlanmış savaşçıyla ustalaşır. 25 yaratık yen (Sv 28+), sonra benim şampiyonumla düello et.</p><button class="btn sm" data-act="cq:start">Kabul Et</button></div>';
  if(c.st==='kill')return '<div class="qcard"><h6>Sınıf Ustalığı</h6><div class="qbar"><i style="width:'+Math.min(100,c.n/25*100)+'%"></i><span>'+c.n+' / 25</span></div><p class="mt">Seviye 28 ve üstü yaratıklar sayılır.</p></div>';
  if(c.st==='duel')return '<div class="qcard new"><h6>Şampiyon Düellosu</h6><p>Hazırsan şampiyonumla karşılaş. Yenilirsen tekrar deneyebilirsin.</p><button class="btn sm" data-act="cq:duel">Düelloya Başla</button></div>';
  if(c.st==='choose'){h='<div class="qcard new"><h6>Yolunu Seç</h6><p>Bu seçim kalıcıdır. Görünüşün, pasiflerin ve yeteneklerin değişecek.</p><div class="subs">';
   for(const k of SUBOF(p.cls)){const S=SUB[k];h+='<div class="subc" style="border-color:'+S.col+'"><b style="color:'+S.col+'">'+S.n+'</b><p>'+S.d+'</p><small class="mt">Pasif: '+bonusTxt(S.pas)+'</small><small class="mt">Yetenekler: '+SUBSK[k].map(x=>x[1]).join(', ')+'</small><button class="btn sm" data-act="cq:pick:'+k+'">'+S.n+' Ol</button></div>'}
   return h+'</div></div>'}
 }
 if(p.sub&&!p.awk){
  if(p.lvl<70)return '<div class="qcard"><h6>'+SUB[p.sub].n+'</h6><p class="mt">Seviye 70\'te Uyanış sınavı açılır: kendi gölgenle yüzleşeceksin.</p></div>';
  if(!c||c.st!=='awk')return '<div class="qcard new"><h6>Uyanış: Gölge İkizin</h6><p>İçindeki karanlık, senin bir kopyası olarak vücut buldu. Onu yen ve kanatlarını kazan.</p><button class="btn sm" data-act="cq:awk">Gölgenle Yüzleş</button></div>';
 }
 if(p.awk)return '<div class="qcard"><h6 style="color:'+SUB[p.sub].col+'">'+SUB[p.sub].n+' · Uyanmış</h6><p class="mt">Tüm yolları aştın. Uyanış yetenekleri listede.</p></div>';
 return h;
}
function renderSkills(){
 const p=G.p,L=p.load,max=loadSlots(p),fr=talPts(p)-talSpent(p),tabs='<div class="tabs"><button class="tab'+(G.skTab!=='tal'?' on':'')+'" data-act="sktab:sk">Yetenekler</button><button class="tab'+(G.skTab==='tal'?' on':'')+'" data-act="sktab:tal">Yetenek Ağacı'+(fr>0?' <b class="gold">('+fr+')</b>':'')+'</button></div>';
 if(G.skTab==='tal'){$('skBody').innerHTML=tabs+talHTML();return}
 $('skBody').innerHTML=tabs+skBookHTML();
}
function openNpc(n){if(!n)return;if(n.role==='shop'&&n.id&&G.shopEvt){genShop();G.shopEvt=false}G.openNpc=n;closeAll(true);G.openNpc=n;$('pNpc').classList.add('open');renderNpc();blip(500)}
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
/* ---- Yaratık Rehberi ---- */
function renderBes(){
 const p=G.p,keys=Object.keys(EN).filter(k=>p.bes[k]&&p.bes[k].seen);
 let h='<p class="mt">Keşfedilen yaratıklar: '+keys.length+' / '+Object.keys(EN).length+' · <b class="gold">Av Ustalığı: '+mTotal(p)+' ★</b> (her tür için 10/50/150 öldürme) → <b>+%'+(mBonus(p)*100).toFixed(1)+' saldırı</b>, altın bonusu</p><div class="besgrid">';
 keys.forEach(k=>{const d=EN[k],b=p.bes[k],known=b.k>=1||b.sc;h+='<div class="bes'+(d.boss?' boss':'')+(d.rare?' rare':'')+'"><canvas width="96" height="96" data-bes="'+k+'"></canvas><div><b>'+d.n+'</b> <span class="gold">'+'★'.repeat(mStars(k))+'<span class="mt">'+'☆'.repeat(3-mStars(k))+'</span></span>'+(d.boss?' <small class="bosst">BOSS</small>':d.rare?' <small class="raret">NADİR</small>':'')+'<br><small class="mt">Yenilen: '+(b.k||0)+(d.mat?' · Düşürür: '+d.mat[0]:'')+'</small><br><small>Zayıf: '+(known?((d.weak||[]).map(elPill).join(' ')||'yok'):'?')+'</small><br><small>Dirençli: '+(known?((d.res||[]).map(elPill).join(' ')||'yok'):'?')+'</small></div></div>'});
 $('besBody').innerHTML=h+'</div>';
 $$('#besBody canvas').forEach(cn=>{const d=EN[cn.dataset.bes],g=cn.getContext('2d');monPre(d).then(()=>{const s=Math.min(1.6,80/Math.max(monH(d,1),monW(d,1)));g.clearRect(0,0,96,96);drawMon(g,d,48,90,s,-1,{t:0})})});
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
function renderAch(){const p=G.p;$('achBody').innerHTML='<p class="mt">Kazanılan: '+Object.keys(p.ach).length+' / '+ACH.length+' · Her başarım altın ödülü verir.</p><div class="achgrid">'+ACH.map(([id,n,f,d])=>'<div class="ach'+(p.ach[id]?' got':'')+'"><b>'+(p.ach[id]?'★ ':'☆ ')+n+'</b><small>'+d+'</small>'+(ACHR[id]?'<small style="color:'+RAR[ACHR[id][0]].c+'">Ödül: '+ACHR[id][1]+' ('+RAR[ACHR[id][0]].n+')</small>':'')+'</div>').join('')+'</div>'}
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
/* ---- HUD ---- */
function buildBar(){
 const p=G.p;if(!p)return;let h='';
 [['hp','Z'],['mp','X'],['cure','V']].forEach(([k,key])=>{h+='<button class="slot" data-act="pot:'+k+'" title="'+POTN[k]+' ('+key+')">'+icoFill(POTICON[k])+'<em class="key">'+key+'</em><b class="cnt" id="n_'+k+'">'+p.pot[k]+'</b></button>'});
 h+='<span class="sep"></span>';
 const max=loadSlots(p);for(let i=0;i<max;i++){const id=p.load[i],s=id&&SKX[id];h+='<button class="slot sk'+(s?'':' empty')+'" data-act="skills"'+(s?' data-skt="'+id+'"':'')+'>'+(s?icoFill(skillIcon(s,CLS[p.cls].style)):'')+'<em class="key">'+(i+1)+'</em></button>'}
 h+='<span class="sep"></span><button class="slot" data-act="recall" title="Kampa dön (H)">'+icoFill('menhir')+'<em class="key">H</em></button>';
 const k=p.load.join(',')+max+'|'+p.pot.hp+p.pot.mp+p.pot.cure;if($('bar')._k!==k){$('bar')._k=k;$('bar').innerHTML=h}
}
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
function buildPartyCards(){
 const bt=G.bt;$('btParty').innerHTML=bt.heroes.map((u,i)=>'<div class="hc" id="hc'+i+'"><canvas width="52" height="52"></canvas><div class="hci"><div class="hcn"><b>'+u.name+'</b><span>Sv '+u.lvl+'</span></div><div class="bar hp"><i></i><span></span></div><div class="bar mp"><i></i><span></span></div><div class="hcs"></div></div></div>').join('')+'<div class="lim" id="limBox"><span>LİMİT</span><div class="bar lm"><i id="limF"></i></div></div>';
 bt.heroes.forEach((u,i)=>{const f=charFaceCanvas(u.ch,52);if(f)$('hc'+i).querySelector('canvas').getContext('2d').drawImage(f,0,0)});
}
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
function showMenu(mode){
 const bt=G.bt,u=bt.pending&&bt.pending.u;if(!u)return;clearTarget();G.menuMode=mode;
 const C=$('btCmd');let h='';const p=G.p;
 const B=(act,ic,label,dis,cls,tip)=>'<button class="bcm '+(cls||'')+'" data-bact="'+act+'"'+(dis?' disabled':'')+(tip?' title="'+tip+'"':'')+'>'+(ic?icoHTML(ic,30):'')+'<span>'+label+'</span></button>';
 const t=estTarget();
 if(mode==='main'){
  h+='<div class="bhead">'+(u.full||u.name)+' ne yapsın?</div><div class="bgrid">';
  const be=estDmg(u,{pow:1,el:u.attEl},t);
  h+=B('attack',u.style==='shoot'?'attacks/bow':u.style==='cast'?'attacks/magic-missile':u.style==='thrust'?'attacks/spear':'attacks/sword-human','Saldır '+estHTML(be));
  h+=B('skills','attacks/staff-magic','Yetenek',!u.skills.length);
  h+=B('items','pot_hp','Eşya');
  h+=B('guard','attacks/heater-shield','Savun');
  h+=B('flee','menhir','Kaç',bt.boss);
  const rk=recentKey(u),rc=((G.p.recent||{})[rk]||[]).map(id=>u.skills.findIndex(s=>s.id===id)).filter(i=>i>=0);
  if(rc.length){h+='</div><div class="brecent"><div class="bsub">Son kullanılanlar</div>';rc.forEach(i=>{const s=u.skills[i],ec=EL[s.el]&&s.pow?EL[s.el].c:'#e8dcc0',e=s.tgt==='one'||s.tgt==='all'?estDmg(u,s,t):null;
   const cl=cdLeft(u,s);h+='<button class="brc'+(s.pow&&s.el!=='phys'?' el_'+s.el:'')+(cl?' cdn':'')+'" data-bact="sk:'+i+'"'+(u.mp<s.cost||cl?' disabled':'')+' title="'+esc(s.d||'')+'">'+(cl?'<i class="cdo">⌛'+cl+'</i>':'')+icoHTML(skillIcon(s,u.style),28)+'<b style="color:'+ec+'">'+s.n+'</b>'+estHTML(e,s.tgt==='all')+'<em class="cost">'+s.cost+'</em></button>'});h+='</div><div class="bgrid">'}
  if(u.isP&&bt.limit>=100)h+=B('limit','attacks/lightbeam','LİMİT: '+heroLimit(p).n,false,'blimit');
  h+='</div>';
 }else if(mode==='skills'){
  h+='<div class="bhead">Yetenekler <small>('+(u.res_n||'Mana')+': '+Math.floor(u.mp)+')</small>'+(t?'<small class="mt"> · hedef: '+t.name+'</small>':'')+'</div><div class="blist">';
  u.skills.forEach((s,i)=>{const ec=EL[s.el]&&s.pow?EL[s.el].c:'#d8d0bf',e=s.tgt==='one'||s.tgt==='all'?estDmg(u,s,t):null;
   const cl=cdLeft(u,s);h+='<button class="bsk'+(s.pow&&s.el!=='phys'?' el_'+s.el:'')+(cl?' cdn':'')+'" data-bact="sk:'+i+'"'+(u.mp<s.cost||cl?' disabled':'')+' data-tx="'+txa('<b>'+s.n+'</b><br>'+(s.d||'')+'<br><span class=mt>'+skDesc(s,s.rank||1)+'</span>')+'">'+(cl?'<i class="cdo">⌛'+cl+'</i>':'')+icoHTML(skillIcon(s,u.style),34)+'<span><b style="color:'+ec+'">'+s.n+(s.rank>1?' <small>K'+s.rank+'</small>':'')+'</b><small>'+skType(s)+(s.cd?' · ⌛'+s.cd:'')+'</small></span>'+estHTML(e,s.tgt==='all')+'<em class="cost">'+s.cost+'</em></button>'});
  h+='</div><button class="bcm back" data-bact="back"><span>Geri</span></button>';
 }else if(mode==='items'){
  h+='<div class="bhead">Eşyalar</div><div class="blist">';
  [['hp','%45 can'],['mp','%50 kaynak'],['cure','Kötü etkileri siler'],['rev','Düşeni %50 canla diriltir'],['elixir','Tüm takımı tamamen yeniler']].forEach(a=>{h+='<button class="bsk" data-bact="it:'+a[0]+'"'+(p.pot[a[0]]<=0?' disabled':'')+'>'+icoHTML(POTICON[a[0]],32)+'<span><b>'+POTN[a[0]]+'</b><small>'+a[1]+'</small></span><em class="cost">×'+p.pot[a[0]]+'</em></button>'});
  h+='</div><button class="bcm back" data-bact="back"><span>Geri</span></button>';
 }else if(mode==='summons'){
  h+='<div class="bhead">Ruh Çağır (30 kaynak, savaşta 1 kez)</div><div class="blist">';
  p.summons.forEach(id=>{const s=SUMMON[id];h+='<button class="bsk" data-bact="sm:'+id+'">'+icoHTML('orb_purple',32)+'<span><b style="color:'+s.c+'">'+s.n+'</b><small>'+s.d+'</small></span></button>'});
  h+='</div><button class="bcm back" data-bact="back"><span>Geri</span></button>';
 }
 C.innerHTML=h;C.hidden=false;
}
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
function bountyHTML(){const p=G.p;if(!p.bounty||p.bounty.zi!==G.zi||Date.now()-p.bounty.t>20*60*1000)genBounties();syncCol();const B=p.bounty,tok=p.mats['Şeref Nişanı']||0;
 let h='<p class="mt">Sözleşmeler her 20 dakikada ve bölge değişince yenilenir. Ödül: altın, tecrübe ve <b class="gold">Şeref Nişanı</b> (elinde: '+tok+').</p><div class="shoplist">';
 for(const b of B.list){const ok=b.prog>=b.n;h+='<div class="shoprow">'+icoHTML('mat_scroll',28)+'<div class="sn"><b>'+b.t+'</b><small class="mt">'+Math.min(b.prog,b.n)+' / '+b.n+' · ödül '+b.tok+' nişan</small></div>'+(b.done?'<span class="ok">Tamamlandı</span>':'<button class="btn sm" data-act="bturn:'+b.id+'"'+(ok?'':' disabled')+'>Teslim</button>')+'</div>'}
 h+='</div><h5>Şeref Nişanı Takası</h5><div class="shoplist">';
 for(const [k,n,c] of BOUNTYSHOP)h+='<div class="shoprow">'+icoHTML(k==='epic'||k==='leg'?'ring_gold':matIcon(n),28)+'<div class="sn"><b>'+n+'</b><small class="mt">'+c+' nişan</small></div><button class="btn sm" data-act="btok:'+k+'"'+(tok<c?' disabled':'')+'>Takas</button></div>';
 return h+'</div>'}
const BOUNTYSHOP=[['stone','Güçlendirme Taşı ×3',2],['dust','Şans Tozu',5],['charm','Koruma Tılsımı',12],['elixir','Kutsal Su',6],['epic','Destansı Sınıf Eşyası',25],['leg','Efsanevi Sınıf Eşyası',80]];
