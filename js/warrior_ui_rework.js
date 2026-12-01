/* Eldoria — Warrior skill book + hold-to-learn interaction.
   Keeps the Codex skill data/combo engine intact; warrior-only presentation. */
(function(){
 'use strict';
 if(typeof G==='undefined'||typeof renderSkills!=='function'||typeof ELDORIA_SKILL_CATALOG==='undefined'||!ELDORIA_SKILL_CATALOG.warrior)return;
 const escW=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const nodes=()=>T9&&T9.warrior&&T9.warrior[0]?T9.warrior[0].nodes:[];
 const branches=ELDORIA_SKILL_CATALOG.warrior.branches;
 const openBranches=new Set();
 let searchTerm='';
 const triggerNames={
  on_fracture_hit:'Zırhı kırılmış hedefe ilk kez vurduğunda',on_block:'Bir saldırıyı blokladığında',on_combo:'Bir yetenek kombosu tamamladığında',
  on_low_health:'Canın yarının altına düştüğünde',on_rage_spend:'Öfke harcadığında',on_kill:'Bir düşmanı öldürdüğünde',
  on_intercept:'Bir müttefik yerine hasar üstlendiğinde',on_shield_break:'Kalkanın kırıldığında',on_ally_critical:'Bir müttefik ölümcül darbe aldığında',
  on_duel_attacked:'Düello işaretli hedef sana saldırdığında',on_three_skills_same_target:'Aynı hedefe üç farklı yetenekle vurduğunda',
  on_duel_kill:'Düello işaretli hedefi öldürdüğünde',on_cross_branch:'Başka bir uzmanlık dalından yetenek kullandığında',
  on_team_support:'Takımına destek yeteneği uyguladığında',on_ally_heal:'Bir müttefiki iyileştirdiğinde',
  on_low_target_mark:'Canı azalmış hedefi ilk kez işaretlediğinde',on_failed_execute:'İnfaz eşiği sağlanamadığında',
  on_execute_kill:'İnfazla bir düşmanı öldürdüğünde'
 };
 const normalizeSearch=s=>String(s||'').toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');
 const fieldNames={fracture:'Zırh çatlağı',rage_brand:'Kızıl öfke izi',bastion:'Siper mührü',duel_mark:'Düello işareti',war_banner:'Savaş sancağı',sentence:'Hüküm damgası',sentence_mark:'Hüküm damgası'};
 const producerFor=key=>{for(const branch of branches){const skill=branch.skills.find(x=>((x.extra&&x.extra.mark)||(x.kind==='field'&&branch.field))===key);if(skill)return{skill,branch}}return null};
 const targetNames={one:'Tek hedef',all:'Tüm düşmanlar',self:'Kendin',ally:'Tek müttefik',allies:'Tüm takım',dead:'Düşmüş müttefik'};
 function icon(s){
  try{if(s&&typeof skillIcon==='function'&&typeof icoHTML==='function')return icoHTML(skillIcon(s,CLS.warrior.style),42)}catch(_){}
  return '<span class="wsk-fallback">⚔</span>';
 }
 function activeStats(s){
  const out=[];
  if(s.pow)out.push('Vuruş gücü <b>%'+Math.round(s.pow*100)+(s.hits>1?' · '+s.hits+' vuruş':'')+'</b>');
  else out.push('<b>Duruş / hazırlık yeteneği</b>');
  out.push('Hedef <b>'+(targetNames[s.tgt]||'Özel')+'</b>');
  out.push('Bedel <b>'+s.cost+' Öfke</b>');
  if(s.pierce)out.push('Zırh delme <b>%'+Math.round(s.pierce*100)+'</b>');
  if(s.st&&s.st.length)out.push('Durum <b>'+s.st.map(x=>(ST[x[0]]&&ST[x[0]].n||x[0])+' · %'+Math.round(x[1]*100)+' · '+x[2]+' tur').join(' / ')+'</b>');
  if(s.buff&&s.buff.length)out.push('Duruş etkisi <b>'+s.buff.map(x=>(ST[x[0]]&&ST[x[0]].n||x[0])+' · '+x[1]+' tur').join(' / ')+'</b>');
  return out.map(x=>'<div class="wsk-stat">'+x+'</div>').join('');
 }
 function combo(s){
  const e=s._eldoria||{};
  if(e.key){
   const triggered=branches.flatMap(b=>b.skills.filter(x=>x.extra&&x.extra.consume===e.key).map(x=>x.n));
   const personal=e.kind==='resource'||['rage_brand','martyr_vow','monk_counter','blood_guard','blood_oath'].includes(e.key);
   const turns=(e.extra&&e.extra.turns)||3;
   return '<div class="wsk-combo prep"><b>UYGULADIĞI ETKİ</b><span><strong>'+escW(fieldNames[e.key]||e.key)+'</strong> · '+(personal?'Kendi üzerinde '+turns+' tur biriktirir.':'Hedef üzerinde '+turns+' tur kalır.')+'</span>'+(triggered.length?'<div class="wsk-triggered"><b>TETİKLENEN YETENEKLER</b><div class="wsk-triggered-list">'+triggered.map(x=>'<span>'+escW(x)+'</span>').join('')+'</div></div>':'')+'</div>';
  }
  if(e.kind==='finisher'){
   const producer=producerFor(e.consume),name=fieldNames[e.consume]||e.consume||'Hazırlanan etki';
   const prep=producer?producer.skill.n+' · '+producer.branch.n:'Üretici yetenek katalogda tanımlı değil.';
   return '<div class="wsk-combo finish"><b>TÜKETTİĞİ ETKİ</b><span><strong>'+escW(name)+'</strong> yükünü tüketir ve özel reaksiyon oluşturur.</span>'+(producer?'<div class="wsk-triggered"><b>ETKİYİ UYGULAYAN YETENEK</b><div class="wsk-triggered-list"><span>'+escW(prep)+'</span></div></div>':'')+'</div>';
  }
  if(e.extra&&e.extra.op)return '<div class="wsk-combo special"><b>ÖZEL MEKANİK</b><span>Bu yetenek kendi savaş kuralını ve tetikleyicisini kullanır.</span></div>';
  return '';
 }
 function searchMatches(n,branch){
  if(!searchTerm.trim())return true;
  const s=n.act?SKX[n.act]:null,e=s&&s._eldoria||{},producer=e.consume&&producerFor(e.consume),finishers=e.key?branches.flatMap(b=>b.skills.filter(x=>x.extra&&x.extra.consume===e.key).map(x=>x.n)):[];
  const parts=[n.n,n.d,branch.n,branch.d,fieldNames[e.key],fieldNames[e.consume],e.key,e.consume,producer&&producer.skill.n,producer&&producer.branch.n,finishers.join(' ')];
  if(n.passive)parts.push(triggerNames[n.passive.trigger],n.passive.trigger,n.passive.effect,n.passive.desc);
  if(s)parts.push(s._eldoria.kind,s._eldoria.finisher,s._eldoria.extra&&JSON.stringify(s._eldoria.extra));
  return normalizeSearch(parts.filter(Boolean).join(' ')).includes(normalizeSearch(searchTerm.trim()));
 }
 function card(n,branch,kind,p){
  const rank=(p.tal||{})[n.id]||0,ready=!!rank,s=n.act?SKX[n.act]:null;
  const equipped=!!(s&&p.load.includes(s.id));
  const title=escW(n.n),desc=escW(n.d||'');
  let h='<article class="wsk-card '+(kind==='active'?'active':'passive')+(ready?' learned':' locked')+(equipped?' equipped':'')+'">';
  h+='<div class="wsk-cardhead"><div class="wsk-art">'+(s?icon(s):'<span class="wsk-fallback">✧</span>')+'</div><div class="wsk-cardtitle"><small>'+(kind==='active'?'AKTİF YETENEK':'PASİF USTALIK')+' · '+escW(branch.n)+'</small><h4>'+title+'</h4><span>Gereken seviye '+n.lv+'</span></div><b class="wsk-state">'+(equipped?'KUŞANILDI':ready?'ÖĞRENİLDİ':'KİLİTLİ')+'</b></div>';
  h+='<p class="wsk-desc">'+desc+'</p>';
  if(s)h+='<div class="wsk-stats">'+activeStats(s)+'</div>'+combo(s);
  else h+='<div class="wsk-combo passive"><b>TETİKLEYİCİ</b><span>'+(n.passive?escW(triggerNames[n.passive.trigger]||'Savaş koşulu gerçekleştiğinde'):'Pasif etki')+'</span></div><div class="wsk-combo passive"><b>USTALIK ETKİSİ</b><span>'+desc+'</span></div>';
  h+='<footer class="wsk-foot">';
  if(ready&&s)h+='<button class="wsk-action '+(equipped?'remove':'equip')+'" data-act="ed-equip:'+s.id+'">'+(equipped?'KUŞANMAYI BIRAK':'KUŞAN')+'</button>';
  else if(!ready)h+='<button class="wsk-action tree" data-act="wskill-tree:'+n.id+'">AĞAÇTA GÖRÜNTÜLE</button>';
  else h+='<span class="wsk-passive-owned">PASİF ETKİN</span>';
  h+='</footer></article>';return h;
 }
 function warriorBook(p){
  if(typeof t9Ensure==='function')t9Ensure(p);
  const all=nodes(),filtered=all.filter(n=>searchMatches(n,branches[n.branch]));
  let h='<div class="wsk-shell"><header class="wsk-overview"><div class="wsk-banner-mark">⚔</div><div class="wsk-banner-copy"><small>ELDORIA  /  SAVAŞÇI SINIFI</small><h2>Savaş Sanatları</h2><p>Uzmanlığını seç, tekniklerini öğren ve savaş düzenini kendi oyun tarzına göre kur.</p></div><label class="wsk-search"><span>⌕</span><input id="wskSkillSearch" type="search" value="'+escW(searchTerm)+'" placeholder="Yetenek, iz veya tetikleyici ara…" autocomplete="off"><button type="button" data-wsk-clear aria-label="Aramayı temizle" title="Aramayı temizle">×</button></label></header>';
  h+='<section class="wsk-loadout"><div class="wsk-loadout-head"><div><small>SAVAŞ DÜZENİ</small><b>Kuşanılan Teknikler</b></div><span>'+p.load.length+' / '+loadSlots(p)+' DOLU</span></div><div class="wsk-slots">';
  for(let i=0;i<loadSlots(p);i++){const id=p.load[i],s=id&&SKX[id];h+='<div class="wsk-slot '+(s?'filled':'empty')+'"><div class="wsk-slot-key">'+(i+1)+'</div><div class="wsk-slot-info">'+(s?'<b>'+escW(s.n)+'</b><span>'+s.cost+' Öfke</span>':'<b>Boş teknik yuvası</b><span>Henüz teknik atanmadı</span>')+'</div><span class="wsk-slot-state">'+(s?'KUŞANILDI':'BOŞ')+'</span></div>'}
  h+='</div></section><div class="wsk-legend"><span><i class="a"></i> Aktif yetenek</span><span><i class="p"></i> Pasif ustalık</span><span><i class="l"></i> Öğrenildi</span><span><i class="k"></i> Henüz açılmadı</span></div>';
  for(let bi=0;bi<branches.length;bi++){
   const b=branches[bi],bn=filtered.filter(n=>n.branch===bi),isOpen=openBranches.has(bi)||!!searchTerm.trim(),learnedBranch=bn.filter(n=>(p.tal||{})[n.id]>0).length;
   if(searchTerm.trim()&&!bn.length)continue;
   h+='<section class="wsk-branch '+(isOpen?'expanded':'collapsed')+'"><button class="wsk-branch-toggle" type="button" data-wsk-branch="'+bi+'" aria-expanded="'+(isOpen?'true':'false')+'"><span class="wsk-branch-index">'+String(bi+1).padStart(2,'0')+'</span><span class="wsk-branch-copy"><b>'+escW(b.n)+'</b><small>'+escW(b.d)+'</small></span><span class="wsk-branch-meta"><b>'+learnedBranch+'/'+bn.length+'</b><small>öğrenildi</small></span><span class="wsk-branch-chevron">'+(isOpen?'−':'+')+'</span></button>';
   if(isOpen){h+='<div class="wsk-grid">';for(const n of bn)h+=card(n,b,n.kind==='act'?'active':'passive',p);h+='</div>'}
   h+='</section>';
  }
  if(searchTerm.trim()&&!filtered.length)h+='<div class="wsk-no-results">“'+escW(searchTerm)+'” için yetenek bulunamadı. Yetenek adı, açıklama, tetikleyici veya tüketilen izi arayabilirsin.</div>';
  h+='<p class="wsk-bottom-note">Arama; yetenek adlarını, açıklamaları, uzmanlıkları, tetikleyicileri ve üretilen/tüketilen savaş izlerini tarar. Kilitli yetenekleri ağaçta açabilirsin.</p></div>';
  return h;
 }
 const previousRender=renderSkills;
 renderSkills=function(){
  if(G.p&&G.p.cls==='warrior'&&G.skTab!=='tal'){
   const p=G.p,free=talPts(p)-talSpent(p);
   const tabs='<div class="tabs wsk-tabs"><button class="tab on" data-act="sktab:sk">Yetenekler</button><button class="tab" data-act="sktab:tal">Yetenek Ağacı'+(free>0?' <b class="gold">('+free+')</b>':'')+'</button></div>';
   $('skBody').innerHTML=tabs+warriorBook(p);return;
  }
  previousRender.apply(this,arguments);
 };
 const previousAct=act;
 act=function(a){
  const s=String(a||'');
  if(s.startsWith('wskill-tree:')){
   const id=s.slice(12);if(nodes().some(n=>n.id===id)){G.skTab='tal';G.edPinned=id;G.edDismissHover=null;renderSkills()}return;
  }
  return previousAct.apply(this,arguments);
 };
 let hold=null,skipClick=false,clearSkip=null;
 const skillBody=$('skBody');
 if(skillBody&&!skillBody._wskAccordionBound){skillBody._wskAccordionBound=true;
  skillBody.addEventListener('click',e=>{
   const clear=e.target.closest('[data-wsk-clear]');if(clear){e.preventDefault();searchTerm='';renderSkills();const input=$('wskSkillSearch');if(input)input.focus();return}
   const t=e.target.closest('[data-wsk-branch]');if(!t)return;e.preventDefault();e.stopPropagation();const i=Number(t.dataset.wskBranch);if(openBranches.has(i))openBranches.delete(i);else openBranches.add(i);renderSkills()
  });
  skillBody.addEventListener('input',e=>{
   if(!e.target||e.target.id!=='wskSkillSearch')return;
   searchTerm=e.target.value;const pos=e.target.selectionStart;renderSkills();const next=$('wskSkillSearch');if(next){next.focus();try{next.setSelectionRange(pos,pos)}catch(_){}}
  });
 }
 function clearHold(){
  if(!hold)return;
  if(hold.raf)cancelAnimationFrame(hold.raf);
  if(hold.node&&hold.node.isConnected){hold.node.classList.remove('wp-holding');hold.node.style.removeProperty('--wp-progress')}
  hold=null;
 }
 document.addEventListener('pointerup',e=>{
  if(!hold||e.pointerId!==hold.pointerId)return;
  const done=hold.done;clearHold();
  if(done){skipClick=true;if(clearSkip)clearTimeout(clearSkip);clearSkip=setTimeout(()=>{skipClick=false},450)}
 },true);
 document.addEventListener('pointercancel',e=>{if(hold&&e.pointerId===hold.pointerId)clearHold()},true);
 document.addEventListener('pointermove',e=>{
  if(!hold||e.pointerId!==hold.pointerId||hold.done)return;
  if(Math.hypot(e.clientX-hold.x,e.clientY-hold.y)>12)clearHold();
 },true);
 document.addEventListener('click',e=>{
  if(!skipClick)return;
  e.preventDefault();e.stopPropagation();if(e.stopImmediatePropagation)e.stopImmediatePropagation();
  skipClick=false;if(clearSkip)clearTimeout(clearSkip);
 },true);
 function bindHold(){
  const vp=$('edViewport');if(!vp||vp._wpHoldBound)return;vp._wpHoldBound=true;
  const hoverHint=e=>{const node=e.target.closest&&e.target.closest('.ed-node');if(node)requestAnimationFrame(()=>addHoldHint($('edPreview'),node))};
  vp.addEventListener('pointerover',hoverHint);
  vp.addEventListener('pointermove',hoverHint);
  vp.addEventListener('pointerdown',e=>{
   if(e.button!==0||hold)return;
   const node=e.target.closest&&e.target.closest('.ed-node.ready');
   if(!node||node.classList.contains('learned'))return;
   const id=node.dataset.node;if(!id)return;
   const duration=920;hold={node,id,pointerId:e.pointerId,x:e.clientX,y:e.clientY,start:performance.now(),duration,done:false,raf:0};
   node.classList.add('wp-holding');
   const tick=now=>{
    if(!hold||hold.node!==node||hold.done)return;
    const ratio=Math.min(1,(now-hold.start)/duration);
    node.style.setProperty('--wp-progress',(ratio*100)+'%');
    if(ratio>=1){
     hold.done=true;node.classList.remove('wp-holding');node.classList.add('wp-unlocked');
     skipClick=true;
     if(clearSkip)clearTimeout(clearSkip);
     clearSkip=setTimeout(()=>{skipClick=false},1600);
     act('ed-buy:'+id);
     return;
    }
    hold.raf=requestAnimationFrame(tick);
   };
   hold.raf=requestAnimationFrame(tick);
  },true);
 }
 function addHoldHint(box,node){
  if(!box||!node||!node.classList.contains('ready'))return;
  const foot=box.querySelector('.ed-tipfoot');if(!foot||foot.querySelector('.wsk-hold-hint'))return;
  const buy=foot.querySelector('.ed-buy');if(buy)buy.remove();
  const hint=document.createElement('span');hint.className='wsk-hold-hint';hint.textContent='DÜĞÜMÜN ÜZERİNDE BASILI TUT · 1 YETENEK PUANI HARCAYARAK AÇ';foot.appendChild(hint);
 }
 function decoratePinned(){
  const box=$('edPinned'),id=G.edPinned,node=id&&document.querySelector('#edViewport [data-node=\"'+id+'\"]');
  addHoldHint(box,node);
 }
 const renderWithHold=renderSkills;
 renderSkills=function(){renderWithHold.apply(this,arguments);if(G.skTab==='tal'&&G.p&&G.p.cls==='warrior'){bindHold();decoratePinned()}};
 const css=document.createElement('link');css.rel='stylesheet';css.href='css/warrior-ui-rework.css';document.head.appendChild(css);
})();
