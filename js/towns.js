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
function openNpc(n){if(!n)return;if(n.role==='shop'&&n.id&&G.shopEvt){genShop();G.shopEvt=false}G.openNpc=n;closeAll(true);G.openNpc=n;$('pNpc').classList.add('open');renderNpc();blip(500)}
/* ---------------- 3) GÖRÜNÜMLER EŞYALARLA GELİR (gardırop parayla değil, bulunarak açılır) ---------------- */
// tüccar: Kanatlar ve Kuyruklar sekmesi
{const _sh=shopHTML;shopHTML=function(){let h=_sh.apply(this,arguments);if(!HAS_DL)return h;
 h=h.replace('</div>','<button class="tab'+(G.shopTab==='kanat'?' on':'')+'" data-act="shoptab:kanat">Kanatlar</button></div>');
 if(G.shopTab!=='kanat')return h;const p=G.p;h=h.slice(0,h.indexOf('</div>')+6);
 h+='<div class="shoplist wingshop">'+dlOf(['wings','tail']).map(k=>{const own=(p.wunl||{})[k],pr=WINGP(k);
  return '<div class="shoprow"><canvas class="wingprev" data-k="'+k+'" width="72" height="72"></canvas><div class="sn"><b style="color:'+(/wings/.test(k)?'#c9a0ff':'#e8c070')+'">'+esc(trName(k))+'</b><small class="mt">'+(/wings/.test(k)?'Kanat':'Kuyruk')+' · yalnızca görünüm</small></div>'+
  (own?'<span class="mt">Sahipsin</span>':'<button class="btn sm" data-act="buywing:'+k+'"'+(p.gold<pr?' disabled':'')+'>'+fmtN(pr)+' altın</button>')+'</div>'}).join('')+'</div>';
 setTimeout(paintWings,30);return h}}
/* ---------------- 19) DEMİRCİ: örs başında güçlendirme sahnesi ---------------- */
{const _sh=smithHTML;smithHTML=function(){const tab=G.smithTab||'bas';let h=_sh.apply(this,arguments);if(tab!=='bas')return h;const i=h.indexOf('</div>')+6;return h.slice(0,i)+enhStageHTML(G.p)}}
/* ---------- 2) ÇANTA KAPASİTESİ ---------- */
const BAG0=10,BAGMAXC=60;
function bagMax(p){p=p||G.p;if(!p)return BAG0;if(p.bagMax==null)p.bagMax=p.bag&&p.bag.length>BAG0?Math.min(BAGMAXC,Math.ceil(p.bag.length/5)*5+5):BAG0;return p.bagMax}
const bagUpPrice=p=>Math.round(400*Math.pow(1.55,(bagMax(p)-BAG0)/5));
{const _sh=shopHTML;shopHTML=function(){let h=_sh.apply(this,arguments);try{const p=G.p;if((G.shopTab||'al')==='al'){const m=bagMax(p),pr=bagUpPrice(p);
 const row='<div class="bagup"><div class="bgi">🎒</div><div class="sn"><b>Çanta Genişletme</b><small class="mt">Kapasite '+m+' → '+Math.min(BAGMAXC,m+5)+' yuva · en fazla '+BAGMAXC+'</small></div>'+(m>=BAGMAXC?'<span class="ok">En büyük çanta</span>':'<button class="btn sm gold" data-act="bagup"'+(p.gold<pr?' disabled':'')+'>'+fmtN(pr)+' altın</button>')+'</div>';
 h=h.replace('<div class="shoplist">',row+'<div class="shoplist">')}}catch(e){}return h}}
/* ---------- 3) KASABA ATLASI ---------- */
for(const k in TOWNP){const r=TOWNP[k];WA.props[k]=[r[0],r[1],r[2],r[3],r[4],null,'assets/w/town.png']}
{const _dp=drawProp;drawProp=function(c,key,x,y,s,alpha){const r=WA.props[key];if(!r||!r[6])return _dp.apply(this,arguments);const im=img(r[6]);if(!im)return;s=s||1;const w=r[2]*s,h=r[3]*s;
 if(alpha!=null){c.save();c.globalAlpha*=alpha}c.drawImage(im,r[0],r[1],r[2],r[3],Math.round(x-w/2),Math.round(y-h*r[4]),w,h);if(alpha!=null)c.restore()}}
/* ---------- 4) ŞEHİR VE KÖY YERLEŞİMİ ---------- */
const CITYN=['Kasabası','Şehri','Krallığı'],VILN=['Değirmenköy','Söğütlü','Kuzuluk','Taşpınar','Ardıçlı','Yelkovan','Karaağaç','Gümüşdere','Ilıcak','Kırlangıç','Meşelik','Ballıca','Sazlıdere','Ulupınar','Kayabaşı','Dutluk','Akçakavak','Çamlıbel','Yazlık','Börkçü','Elmalı','Çınarlı','Kuyucak','Altınova','Bozdoğan','Yeşilyurt','Tilkili','Pınarbaşı','Koyunlu','Tepeköy'];
const ELDN=['Yaşlı Hamit','Muhtar Sevim','Dede Korkut','Nine Fadime','Muhtar İlyas','Yaşlı Selim','Ana Gülbahar','Muhtar Tahir'];
const INNN=['Hancı Rıza','Hancı Peri','Hancı Bekir','Hancı Leyla'],VSHN=['Seyyar Tüccar Ali','Tüccar Melek','Tüccar Osman','Tüccar Nazlı'];
// ---- KÖYLER ----
// köy görevleri: muhtarlara
ZONES.forEach((Zn,zi)=>{const nv=zi===0?2:3,L=[];for(const id of ['q'+zi+'_x1','q'+zi+'_x2','q'+zi+'_x3','q'+zi+'_x5','q'+zi+'_x7','q'+zi+'_s3'])if(QS[id])L.push(id);
 Zn.vq=Array.from({length:nv},()=>[]);L.forEach((id,i)=>{const vi=i%nv,eid='el'+zi+'_'+vi;Zn.vq[vi].push(id);const old=Zn.npcs.find(n=>n.id===QS[id].npc);if(old&&old.quests)old.quests=old.quests.filter(x=>x!==id);QS[id].npc=eid})});
Object.assign(ROLEN,{elder:'Köy Muhtarı',inn:'Hancı',caravan:'Kervanbaşı'});
Object.assign(ROLED,{elder:'Köyün muhtarı. Köye özgü görevler verir.',inn:'Dinlen: can ve kaynak dolar, bir süre tecrübe bonusu.',caravan:'Kervan koruma görevleri verir: kervanı köye sağ salim ulaştır.'});
/* ---------- 5) HAN ve KERVANBAŞI PANELLERİ ---------- */
const restCost=()=>Math.round(10+G.Z.lv[1]*6);
{const _rn=renderNpc;renderNpc=function(){const r=_rn.apply(this,arguments);try{const n=G.openNpc,B=$('npcBody');if(!n||!B)return r;
 if(n.role==='inn'){const c=restCost(),p=G.p;B.insertAdjacentHTML('beforeend','<div class="qcard"><h6>🛏 Handa Dinlen</h6><p>Canın ve kaynağın tamamen dolar. Sıcak yemek ve rahat yatak: 10 dakika <b>+%15 tecrübe</b>.</p><button class="btn sm gold" data-act="rest"'+(p.gold<c?' disabled':'')+'>Dinlen · '+fmtN(c)+' altın</button></div>')}
 if(n.role==='caravan')B.insertAdjacentHTML('beforeend',caravanHTML())}catch(e){console.warn(e)}return r}}
/* ---------- 6) KERVANLAR ---------- */
function roadPath(fromI,toI){const W=G.W;if(!W||!W.edges)return null;const adj={};W.edges.forEach((e,k)=>{(adj[e[0]]=adj[e[0]]||[]).push([e[1],k,0]);(adj[e[1]]=adj[e[1]]||[]).push([e[0],k,1])});
 const prev={},q=[fromI];prev[fromI]=null;while(q.length){const n=q.shift();if(n===toI)break;for(const [m,k,rev] of (adj[n]||[]))if(!(m in prev)){prev[m]=[n,k,rev];q.push(m)}}
 if(!(toI in prev))return null;const segs=[];let n=toI;while(prev[n]){const [pn,k,rev]=prev[n];let pts=W.routes[k].slice();if(rev)pts.reverse();segs.unshift(pts);n=pn}
 const out=[];segs.forEach(s=>s.forEach(pt=>{const l=out[out.length-1];if(!l||Math.hypot(l.x-pt.x,l.y-pt.y)>4)out.push({x:pt.x,y:pt.y})}));return out}
const vilIdx=v=>G.W.regions.findIndex(r=>r.vil===v);
function carReward(v){const lv=G.Z.lv[1],d=Math.hypot(v.x-G.W.camp.x,v.y-G.W.camp.y);return {g:Math.round((40+lv*22)*(1+d/2500)),tok:3+Math.floor(lv/15),xp:Math.round(need(G.p.lvl)*.1)}}
function caravanStart(i){const W=G.W,v=W.towns[i];if(!v||G.car)return;const path=roadPath(0,vilIdx(v));if(!path||path.length<2){toast('Bu köye giden yol bulunamadı.');return}
 G.car={v,vi:i,path,seg:0,x:path[0].x,y:path[0].y,hp:100,amb:[.33,.68],done:0,dist:0,total:path.reduce((a,p,k)=>k?a+Math.hypot(p.x-path[k-1].x,p.y-path[k-1].y):0,0),face:1,wait:0};
 closeAll();banner('🐎 Kervan Yola Çıktı',v.name+' köyüne eşlik et');sfx('k2:lvl',.4);feed('<b style="color:#e8c48a">🐎 Kervan:</b> '+v.name+' yolunda. Yanında kal!',1)}
setInterval(()=>{try{caravanTick(.1)}catch(e){console.warn(e)}},100);
(async()=>{try{const L={sex:'m',skin:'bronze',hair:'plain',hc:'black',eyes:'brown',vis:['c_chain','l_pants_gray','f_boots_black','h_mail_steel','sp_spear_iron']};await preloadLook(L);G._carGuard=charSprite(L)}catch(e){}})();
// kervan quest: kervanbaşından
ZONES.forEach((Zn,zi)=>{addQ('q'+zi+'_car',{z:zi,npc:'cv'+zi,pre:0,t:'Kervan Yolu',tx:'İlk kervanımı köylerden birine ulaştır. Pusulara dikkat et.',kind:'ev',ev:'caravan',n:1,en:[],min:Zn.lv[0],lv:Zn.lv[0]+1,xpf:.2,gf:1.5,item:1,_x9:1})});
/* ---------- 7) KASABA HAYATI: halk, muhafızlar, hayvanlar ---------- */
const FOLKV=[['c_shirt_white','l_pants_brown','f_shoes_brown'],['c_shirt_forest','l_pants_navy','f_shoes_black'],['c_tabard_yellow','l_pants_brown','f_boots_brown'],['c_shirt_maroon','l_pants_black','f_shoes_brown'],['c_robe_brown','f_shoes_brown'],['c_shirt_navy','l_pants_gray','f_boots_black','h_feather_maroon'],['c_tabard_white','l_pants_navy','f_boots_brown'],['c_leather_brown','l_pants_brown','f_boots_brown']];
const GUARDV=['c_chain','c_tabard_white','l_pants_gray','f_boots_black','h_mail_steel','sp_spear_iron'];
const FOLKN=['Kasabalı','Çiftçi','Zanaatkâr','Tüccar Çırağı','Gezgin','Değirmenci','Çoban','Fırıncı','Balıkçı','Dokumacı'];
const FOLKSAY=['Güzel bir gün, değil mi?','Yollara dikkat et, kurtlar yine azdı.','Pazarda taze ekmek var!','Şehir her geçen yıl büyüyor.','Muhtarla konuştun mu?','Kervanlar geç kaldı bu hafta...','Geceleri dışarı çıkma, tuhaf şeyler dolaşıyor.','Han\'ın çorbası meşhurdur.','Demirci yine sabaha kadar çekiç salladı.','Kahramanlar eskiden çok olurdu.'];
const FOLKP={};
async function folkPool(){const tier=(G.W&&G.W.camp.tier)||0,key='t'+tier;if(FOLKP[key])return FOLKP[key];const L=[];
 for(let i=0;i<6;i++){const sex=i%3===1?'f':'m',l={sex,skin:pick(['light','bronze','olive','brown']),hair:pick(['plain','messy1','long','ponytail','bob']),hc:pick(['darkbrown','blonde','black','redhead']),eyes:'brown',vis:FOLKV[(i+tier*2)%FOLKV.length].slice()};try{await preloadLook(l);L.push(charSprite(l))}catch(e){}}
 const g={sex:'m',skin:'light',hair:'plain',hc:'black',eyes:'brown',vis:GUARDV.slice()};try{await preloadLook(g);L.guard=charSprite(g)}catch(e){}
 return FOLKP[key]=L}
const ANIMK={cow:.55,sheep:.42,pig:.42,chicken:1,llama:.55};
async function townLife(){const W=G.W;if(!W)return;G.events=(G.events||[]).filter(e=>!(e.k==='folk'||e.k==='animal'||e.k==='carv'));const pool=await folkPool();if(!pool.length)return;const tier=W.camp.tier||0;
 const add=(x,y,home,hr,o)=>G.events.push(Object.assign({k:'folk',pzo:1,t:1e12,x,y,hx:home.x,hy:home.y,hr,tx:x,ty:y,wait:Math.random()*3,dir:2,ch:pick(pool),n:pick(FOLKN),say:pick(FOLKSAY)},o||{}));
 const nc=[6,12,18][tier];for(let i=0;i<nc;i++){const a=Math.random()*6.283,d=Math.random()*W.camp.r*.7;add(W.camp.x+Math.cos(a)*d,W.camp.y+Math.sin(a)*d*.8,W.camp,W.camp.r*.75)}
 if(tier>=1&&pool.guard){const wr=W.camp.r+80;for(const [x,y,dir] of [[W.camp.x-wr+40,W.camp.y+60,3],[W.camp.x+wr-40,W.camp.y+60,1],[W.camp.x-40,W.camp.y+(wr*.82)+20,2],[W.camp.x+40,W.camp.y+(wr*.82)+20,2]])G.events.push({k:'folk',pzo:1,t:1e12,x,y,hx:x,hy:y,hr:0,tx:x,ty:y,wait:1e9,dir,ch:pool.guard,n:'Şehir Muhafızı',say:'Şehir güvende. Sorun çıkarma, gezgin.',guard:1})}
 for(const v of (W.towns||[])){for(let i=0;i<3;i++){const a=Math.random()*6.283;add(v.x+Math.cos(a)*90,v.y+Math.sin(a)*60,v,v.r*.8)}
  const kinds=['cow','sheep','chicken','pig','chicken'].concat(G.Z.theme==='snow'||G.Z.theme==='sky'?['llama']:[]);const na=4+Math.floor(Math.random()*4);
  for(let i=0;i<na;i++){const a=Math.random()*6.283,d=180+Math.random()*160,x=v.x+Math.cos(a)*d,y=v.y+Math.sin(a)*d*.75;if(blockedAt(x,y,12))continue;G.events.push({k:'animal',pzo:1,t:1e12,a:pick(kinds),x,y,hx:x,hy:y,hr:90,tx:x,ty:y,wait:Math.random()*4,dir:2})}}
 if(G.car)G.events.push({k:'carv',pzo:1,t:1e12,x:G.car.x,y:G.car.y})}
function lifeTick(dt){if(!G.events||G.bt)return;for(const e of G.events){if(e.k==='carv'){if(G.car){e.x=G.car.x;e.y=G.car.y}continue}if(e.k!=='folk'&&e.k!=='animal')continue;
 if(e.wait>0){e.wait-=dt;e.mv=false;continue}const dx=e.tx-e.x,dy=e.ty-e.y,d=Math.hypot(dx,dy);
 if(d<4){e.mv=false;e.wait=e.k==='animal'?2+Math.random()*5:1+Math.random()*4;const a=Math.random()*6.283,rr=Math.random()*e.hr;e.tx=e.hx+Math.cos(a)*rr;e.ty=e.hy+Math.sin(a)*rr*.75;continue}
 const sp=(e.k==='animal'?(e.a==='chicken'?40:28):55)*dt,nx=e.x+dx/d*sp,ny=e.y+dy/d*sp;if(blockedAt(nx,ny,8)){e.tx=e.x;e.ty=e.y;e.wait=.5;continue}e.x=nx;e.y=ny;e.mv=true;e.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?1:3):(dy<0?0:2)}
 if(G.car&&!G.events.some(e=>e.k==='carv'))G.events.push({k:'carv',pzo:1,t:1e12,x:G.car.x,y:G.car.y});if(!G.car)G.events=G.events.filter(e=>e.k!=='carv')}
let _lt=performance.now();
setInterval(()=>{const n=performance.now(),dt=Math.min(.2,(n-_lt)/1000);_lt=n;try{lifeTick(dt)}catch(e){}},50);
/* ==== Eldoria 7.3 (2/2): isimler, yeni şehir/köy planları, dükkân ayrımı, yemek+içecek, kilit ustası, kervan olayı ==== */

/* ---------- 1) İSİMLER: düzgün fantastik isimler ---------- */
const FN14=['Aldric','Brannoc','Thessaly','Orin','Maelis','Gorrim','Elowen','Corvin','Isolde','Harrek','Seraphel','Tobias','Ysolde','Durgan','Lyra','Fenwick','Rurik','Nimue','Cedric','Aveline','Bjorn','Kaelen','Morwen','Theron','Ilsa','Grimwald','Petra','Edric','Saria','Valen','Hilda','Dorian','Ophelia','Ragnar','Marisol','Alaric','Brienne','Caspian','Freya','Lucan','Mira','Osric','Rowena','Sigurd','Talia','Ulric','Vesna','Wystan','Yorick','Zara','Anselm','Bram','Calla','Desmond','Ebba','Faelan','Gwendolyn','Halvard','Ingrid','Jareth','Keira','Leoric','Magnus','Nessa','Oswin','Perrin','Quilla','Roderick','Sabine','Tristan','Una','Varric','Wren','Xander','Ysabel','Zoltan','Agnar','Belisa','Cormac','Delphine','Eirik','Fiora','Garrick','Helka','Ivor','Jessamy','Korvin','Liesel','Malachi','Nadia','Odo','Pia','Quentin','Rhea','Sven','Tamsin','Ulla','Vidar','Willa','Yannick','Ansgar','Brynja','Caelum','Dagny','Eldric','Gisla','Hakon','Idris','Joran','Kestra'];
const LN14=['Arden','Varos','Bresk','Corrin','Dravek','Eshar','Falk','Halloran','Iversen','Jarnis','Kessar','Lorne','Maddox','Nyrell','Orlan','Pellam','Ravenna','Sollis','Tarrow','Ulmer','Vance','Wexley','Zennor','Belmont','Carrow','Darrow','Elsing','Fennick','Garron','Halden','Ingram','Jorund','Kendrick','Lisle','Morrow','Norring','Prescott','Rennick','Thorne','Valcourt','Wyndham','Ashby','Brannagh','Cailan','Dunmore','Farrel','Greaves','Hollis','Lennart','Mercer','Navarre','Pryor','Rhydian','Sorrel','Tavish','Ulven','Varga','Westley','Zeller','Aubrec','Coriel','Daventry','Esmond','Gautier','Harlan','Ivelle','Lazar','Mallory','Oberon','Quarles','Roswell','Sandor','Tolliver','Vexin'];
const nm14=i=>FN14[i%FN14.length]+' '+LN14[(i*7+3)%LN14.length];
{const REN={Ironwall:'Halloway',Shadowstep:'Varo',Silverbough:'Ithren',Rimeaxe:'Rimmen',Dawnheart:'Delacorte',Emberlord:'Aurex',Nightshade:'Morvayne',Stormwind:'Saelis',Frostborn:'Kaldor',Bloodfang:'Vorn'};
 for(const k in ALLY){const a=ALLY[k];a.n=a.n.replace(/[A-Z][a-z]+$/,w=>REN[w]||w)}
 let k=0;ZONES.forEach((z,i)=>{z.npcs.forEach(n=>{if(n.role==='ally'){if(ALLY[n.ally])n.n=ALLY[n.ally].n}else n.n=nm14(k++)});
  z.npcs.push({id:'gear'+i,n:nm14(k++),role:'gear',hi:'Silah, zırh, takı. Mallarım her gün değişir; bugün kaçırdığını yarın bulamazsın.'},
   {id:'lkm'+i,n:nm14(k++),role:'lockm',hi:'Her kilidin bir dili vardır. Dinlemeyi bilen, açmayı da bilir.'})});
 ELDN.splice(0,ELDN.length,...Array.from({length:12},(_,i)=>nm14(400+i*3)));INNN.splice(0,INNN.length,...Array.from({length:8},(_,i)=>nm14(460+i*5)));VSHN.splice(0,VSHN.length,...Array.from({length:8},(_,i)=>nm14(520+i*7)))}
Object.assign(ROLEN,{shop:'Erzak ve Binek Tüccarı',gear:'Silah ve Zırh Tüccarı',lockm:'Kilit Ustası'});
Object.assign(ROLED,{shop:'İksir, taş, çanta genişletme, binek ve kanat satar; eşya ve malzeme alır.',gear:'Her gün değişen silah, zırh ve takı satar; eşya ve malzeme alır.',lockm:'Kilit Açma dersleri verir, usta maymuncuk satar ve "zorla açma" tekniğini öğretir.'});
NPCLOOK.gear=NPCLOOK.smith;
NPCLOOK.lockm=[['c_leather_black','l_pants_black','f_boots_black','h_hood_black'],['c_leather_brown','l_pants_brown','f_boots_brown','h_hood_brown']];
/* ---------- 2) PROSEDÜREL SUR / ÇİT KAPLAMALARI ---------- */
const W14C={};
function w14Pal(th){return /desert|canyon/.test(th)?['#e8d2a0','#c9a66b','#a3824e','#6d5432','#3e2e1a']:/volcano|shadow|void|dragon|cursed/.test(th)?['#8a8290','#6a6372','#4e4856','#34303a','#1c1a20']:/snow|sky|crystal/.test(th)?['#e6ecf2','#bcc6d0','#97a2ae','#66707c','#363c44']:['#d0cbbd','#aaa598','#858175','#5c5951','#2e2c28']}
function w14Gen(th){const P=w14Pal(th),mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');f(g,w,h);return c},px=(g,x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 // yatay sur: üstte mazgallar, önde taş örgü
 W14C.w14_h=mk(64,64,(g)=>{px(g,0,14,64,50,P[4]);px(g,0,16,64,46,P[2]);
  for(let r=0;r<5;r++){const y=18+r*9,o=r%2?8:0;for(let x=-16+o;x<64;x+=16){px(g,x+1,y,14,7,r%2?P[1]:P[2]);px(g,x+1,y,14,1,P[0]);px(g,x+1,y+6,14,1,P[3])}}
  px(g,0,58,64,6,P[3]);px(g,0,62,64,2,P[4]);px(g,0,14,64,4,P[0]);px(g,0,18,64,1,P[3]);
  for(let x=0;x<64;x+=16){px(g,x+1,2,10,12,P[4]);px(g,x+2,3,8,11,P[1]);px(g,x+2,3,8,2,P[0]);px(g,x+9,5,1,9,P[3])}});
 // dikey sur (yandan görünen üst yüz)
 W14C.w14_v=mk(32,48,(g)=>{px(g,2,0,28,48,P[4]);px(g,4,0,24,48,P[2]);for(let y=0;y<48;y+=12){px(g,5,y+1,10,10,P[1]);px(g,17,y+7,10,10,P[1]);px(g,5,y+1,10,1,P[0]);px(g,17,y+7,10,1,P[0])}px(g,4,0,3,48,P[0]);px(g,25,0,3,48,P[3]);
  for(let y=4;y<48;y+=16){px(g,0,y,6,9,P[4]);px(g,1,y+1,4,7,P[1]);px(g,26,y,6,9,P[4]);px(g,27,y+1,4,7,P[2])}});
 // kule
 W14C.w14_t=mk(56,104,(g)=>{px(g,4,20,48,84,P[4]);px(g,6,22,44,80,P[2]);for(let r=0;r<8;r++){const y=26+r*9,o=r%2?7:0;for(let x=-7+o;x<50;x+=14)px(g,Math.max(6,x+7),y,Math.min(12,50-(x+7)),7,r%2?P[1]:P[2])}
  px(g,0,10,56,12,P[4]);px(g,2,12,52,8,P[1]);px(g,2,12,52,2,P[0]);for(let x=0;x<56;x+=12){px(g,x+1,0,9,12,P[4]);px(g,x+2,1,7,10,P[1]);px(g,x+2,1,7,2,P[0])}
  px(g,22,50,12,18,P[4]);px(g,24,52,8,14,'#1a1410');px(g,24,52,8,3,'#f0b45a');px(g,6,96,44,6,P[3])});
 // çit (tarla)
 W14C.w14_f=mk(64,30,(g)=>{const B=['#c79a5e','#9a7040','#6e4e2a','#3a2814'];px(g,0,9,64,4,B[3]);px(g,0,10,64,2,B[0]);px(g,0,19,64,4,B[3]);px(g,0,20,64,2,B[1]);for(const x of [4,36]){px(g,x,2,7,28,B[3]);px(g,x+1,3,5,26,B[1]);px(g,x+1,3,2,26,B[0])}});
 W14C.w14_fv=mk(14,34,(g)=>{const B=['#c79a5e','#9a7040','#6e4e2a','#3a2814'];px(g,5,0,4,34,B[3]);px(g,6,0,2,34,B[1]);px(g,3,24,8,10,B[3]);px(g,4,25,6,8,B[0])});
 W14C._th=th}
for(const [k,w,h] of [['w14_h',64,64],['w14_v',32,48],['w14_t',56,104],['w14_f',64,30],['w14_fv',14,34]])WA.props[k]=[0,0,w,h,1,null,'@'];
{const _dp=drawProp;drawProp=function(c,key,x,y,s,alpha){const r=WA.props[key];if(!r||r[6]!=='@')return _dp.apply(this,arguments);const th=(G.Z&&G.Z.theme)||'meadow';if(W14C._th!==th)w14Gen(th);const im=W14C[key];if(!im)return;s=s||1;const w=r[2]*s,h=r[3]*s;
 if(alpha!=null){c.save();c.globalAlpha*=alpha}c.drawImage(im,Math.round(x-w/2),Math.round(y-h),w,h);if(alpha!=null)c.restore()}}
/* ---------- 3) ŞEHİR ve KÖY PLANLARI ---------- */
function townPlan(c){const t=c.tier||0,r=c.r,A=r+60,B=Math.round((r+60)*.74),pr=170+t*30,cx=c.x,cy=c.y,ST=[];
 const H=(y,x0,x1,w)=>ST.push([x0,y-w/2,x1,y+w/2]),V=(x,y0,y1,w)=>ST.push([x-w/2,y0,x+w/2,y1]);
 H(cy,cx-A-160,cx+A+160,72);V(cx,t>=2?cy-B+250:cy-B*.7,cy+B+160,72);
 if(t>=1){H(cy-Math.round(B*.55),cx-A+50,cx+A-50,56);H(cy+Math.round(B*.55),cx-A+50,cx+A-50,56)}
 if(t>=2){V(cx-Math.round(A*.55),cy-B+60,cy+B-50,56);V(cx+Math.round(A*.55),cy-B+60,cy+B-50,56)}
 return {A,B,pr,ST,t}}
function vilPlan(v){const ST=[],C=[],x=v.x,y=v.y,ty=v.ty||0;
 if(ty===0)ST.push([x-430,y-30,x+430,y+30]);else if(ty===1)C.push([x,y,150]);else{C.push([x,y,100]);ST.push([x-28,y,x+28,y+300])}
 return {ST,C}}
function townGround(x,y,camp,vils){const P=camp._p||(camp._p=townPlan(camp));
 if(Math.hypot(x-camp.x,y-camp.y)<P.pr)return true;for(const q of P.ST)if(x>q[0]&&x<q[2]&&y>q[1]&&y<q[3])return true;
 for(const v of vils){if(Math.abs(x-v.x)>600||Math.abs(y-v.y)>500)continue;const V=v._p||(v._p=vilPlan(v));for(const q of V.ST)if(x>q[0]&&x<q[2]&&y>q[1]&&y<q[3])return true;for(const q of V.C)if(Math.hypot(x-q[0],y-q[1])<q[2])return true}
 return false}
function buildTowns(o){const {camp,villages,obs,lights,gdeco,T,R,zi,Zn,segD}=o,tier=camp.tier||0,cx=camp.x,cy=camp.y,r=camp.r;
 const P0=camp._p||(camp._p=townPlan(camp)),{A,B,pr,ST}=P0;const rects=[],npcPos={},bd0=T.bld||'timber';
 for(let i=gdeco.length-1;i>=0;i--){const q=gdeco[i];if(!/tree|pine|bush|oak|cn_|palm|birch|willow|spruce/.test(q[0]))continue;if(((q[1]-cx)/(A+110))**2+((q[2]-cy)/(B+110))**2<1||villages.some(v=>Math.hypot(q[1]-v.x,(q[2]-v.y)*1.2)<520))gdeco.splice(i,1)}
 for(let i=obs.length-1;i>=0;i--){const q=obs[i];if(q.way||q.k==='runegate')continue;if(((q.x-cx)/(A+110))**2+((q.y-cy)/(B+110))**2<1||villages.some(v=>Math.hypot(q.x-v.x,(q.y-v.y)*1.2)<520))obs.splice(i,1)}
 const b=n=>WA.props['tb_'+bd0+'_'+n]?'tb_'+bd0+'_'+n:WA.props['tb_timber_'+n]?'tb_timber_'+n:'tb_stone_'+n;
 const pw=(k,s)=>{const q=WA.props[k];return q?[q[2]*(s||1),q[3]*(s||1)]:[32,32]};
 let STL=ST;const onSt=(x0,y0,x1,y1,m)=>STL.some(q=>x0<q[2]+m&&x1>q[0]-m&&y0<q[3]+m&&y1>q[1]-m);
 const free=(x0,y0,x1,y1,m)=>!rects.some(q=>x0<q[2]+m&&x1>q[0]-m&&y0<q[3]+m&&y1>q[1]-m);
 const roadOk=(x,y,w)=>!segD||segD(x,y-10)>w*.32+24;
 const bld=(k,x,y,s,m)=>{if(!WA.props[k])return false;const [w,h]=pw(k,s);const R0=[x-w/2,y-h,x+w/2,y];if(m!=null&&(!free(...R0,m)||onSt(x-w/2,y-h*.55,x+w/2,y,8)||!roadOk(x,y,w)))return false;rects.push(R0);obs.push({x,y,k,s,box:[x-w/2+6,y-Math.min(h*.45,110),x+w/2-6,y-2]});return true};
 const tryB=(k,x,y,s,m)=>{for(const [dx,dy] of [[0,0],[50,0],[-50,0],[0,-40],[90,20],[-90,20]])if(bld(k,x+dx,y+dy,s,m))return true;return false};
 const prop=(k,x,y,s,rr,m)=>{if(!WA.props[k])return false;const [w,h]=pw(k,s);const R0=[x-w/2,y-Math.min(h,40),x+w/2,y];if(m!=null&&(!free(...R0,m)||onSt(...R0,2)||!roadOk(x,y,w*.6)))return false;rects.push(R0);obs.push({x,y,k,s,r:rr==null?Math.max(8,w*.3):rr});return true};
 const deco=(k,x,y,s)=>{if(WA.props[k])gdeco.push([k,x,y,s||1])};
 const wall=(k,x,y,s,box)=>{obs.push({x,y,k,s:s||1,box})};
 // ---- MEYDAN ----
 const way={x:cx,y:cy+pr-26};obs.push({x:way.x,y:way.y,k:'runegate',r:24,way:1,s:1});lights.push({x:way.x,y:way.y-40,r:170});
 if(tier===0){prop('td_well_roof',cx,cy-40,1.3,22);for(const dx of [-110,110])prop('td_bench',cx+dx,cy+10,1.2,10)}
 else if(tier===1){prop(b('fountain'),cx,cy-30,1.25,40);for(const a of [0,1,2,3]){const x=cx+Math.cos(a*1.571+.785)*(pr-34),y=cy+Math.sin(a*1.571+.785)*(pr-40);if(prop('td_lamp',x,y,1.4,5))lights.push({x,y:y-60,r:120})}}
 else{prop('td_monument',cx,cy-40,1.7,46);prop(b('fountain'),cx-pr+70,cy+20,1.05,36);prop(b('fountain'),cx+pr-70,cy+20,1.05,36);prop('td_st_knight',cx-70,cy-50,1.5,10);prop('td_st_angel',cx+70,cy-50,1.5,10);
  for(let i=0;i<8;i++){const a=i/8*6.283+.39,x=cx+Math.cos(a)*(pr-24),y=cy+Math.sin(a)*(pr-30);if(Math.abs(Math.cos(a))<.3&&Math.sin(a)>0)continue;if(prop('td_lamp',x,y,1.4,5))lights.push({x,y:y-60,r:120})}}
 rects.push([cx-pr,cy-pr,cx+pr,cy+pr]);
 // görev ve ödül panoları meydanın kuzeyinde
 prop(b('board'),cx+70,cy-pr+30,1.7,12);npcPos.quest=[cx+34,cy-pr+58];
 prop(b('board'),cx-70,cy-pr+30,1.7,12);npcPos.bounty=[cx-106,cy-pr+58];
 npcPos.rift=[cx+96,cy+pr-46];npcPos.side=[cx-pr+46,cy+52];
 // ---- DÖRT KÖŞE: han (erzak), demirhane, tapınak, pazar ----
 const qx=pr+170+tier*30,S=tier===2?1.35:1.45;
 {const k=tier?b('inn_great'):b('inn_great');bld(k,cx-qx,cy-48,tier?1.25:1.2);npcPos.shop=[cx-qx+20,cy-14];prop('barrel',cx-qx+120,cy-56,1.2,10);prop('crate',cx-qx+146,cy-50,1.2,10)}
 {bld(b('smithy_great'),cx+qx,cy-48,1.3);npcPos.smith=[cx+qx-30,cy-14];prop('td_anvil',cx+qx+100,cy-56,1.4,10);prop('td_rack',cx+qx-110,cy-52,1.2,10)}
 {const k=tier===2?b('chapel_great'):b('chapel_hill'),[w,h]=pw(k,1.25);bld(k,cx-qx,cy+62+h,1.25);npcPos.lore=[cx-qx-w/2-34,cy+86]}
 {const sx=cx+qx-60;for(let i=0;i<2+tier*2;i++){const x=sx-60+(i%3)*96,y=cy+190+Math.floor(i/3)*170;prop('td_stall'+(i%4),x,y,1.15,24)}
  npcPos.gear=[sx-80,cy+64];npcPos.craft=[sx+90,cy+64];npcPos.lockm=[sx+200,cy+64];prop('td_table',sx+150,cy+108,1.2,14);prop('td_firewood',sx+260,cy+104,1.1,12)}
 // ---- KRALLIK SARAYI / ŞEHİR SALONU ----
 if(tier===2){bld(b('hall_great'),cx,cy-B+245,1.5);for(const dx of [-200,200]){prop('td_ban_r',cx+dx,cy-B+230,1.6,6);prop('td_st_knight',cx+dx*.6,cy-B+270,1.5,10)}}
 else if(tier===1)bld(b('hall'),cx,cy-Math.round(B*.55)-34,1.6,null);
 // ---- MAHALLELER: sokaklara dizili evler ----
 const HS=tier===0?['tc_cot_a','tc_cot_b','tc_cot_c','tc_cot_d','tc_long_e',b('house_cottage'),b('house_croft'),b('house_lane')]:tier===1?[b('house_row'),b('house_tall'),b('house_gable'),b('house_wide'),b('house_lane'),b('house_narrow'),b('house_cottage')]:[b('house_manor'),b('house_tall'),b('house_wide'),b('house_row'),b('house_gable'),b('house_narrow')];
 const HSs=k=>/^tc_/.test(k)?.95:tier===2?1.3:1.35;
 if(tier===0){for(let gy=cy-B+110;gy<cy+B+60;gy+=190)for(let gx=cx-A+40;gx<cx+A+40;gx+=165){if(((gx-cx)/(A+40))**2+((gy-cy)/(B+40))**2>1.1||R()<.1)continue;const k=HS[Math.floor(R()*HS.length)];tryB(k,gx+(R()-.5)*40,gy+(R()-.5)*30,HSs(k),20)}}
 else{const hs=ST.filter(q=>q[2]-q[0]>q[3]-q[1]).map(q=>q[1]).concat([cy+B-24]).sort((a,b)=>a-b);
  for(const yb of hs){for(let row=0;row<2;row++){const y=yb-10-row*180;if(y<cy-B+90)continue;for(let x=cx-A+80;x<cx+A-60;x+=(tier===2?175:150)){if(R()<.08)continue;const k=HS[Math.floor(R()*HS.length)];bld(k,x+(R()-.5)*10,y,HSs(k),16)}}}}
 // bahçeler ve sokak süsleri
 for(let i=0;i<40;i++){const x=cx+(R()-.5)*A*1.8,y=cy+(R()-.5)*B*1.8;if(Math.hypot(x-cx,y-cy)<pr+40)continue;const k=['barrel','crate','td_barrel_s','td_hay_heap','td_cart_s1','td_trough','td_bench'][Math.floor(R()*7)];prop(k,x,y,1.15,10,10)}
 for(const q of ST){const hz=q[2]-q[0]>q[3]-q[1];const L=hz?q[2]-q[0]:q[3]-q[1];for(let d=140;d<L-60;d+=tier===0?520:300){const x=hz?q[0]+d:q[2]+16,y=hz?q[1]-6:q[1]+d;if(Math.hypot(x-cx,y-cy)<pr+60)continue;if(prop('td_lamp',x,y,1.35,5,4))lights.push({x,y:y-60,r:110})}}
 // ---- SURLAR (kasabada yok, şehir ve krallıkta dikdörtgen sur, yol geçen yerde kapı) ----
 if(tier>=1){const gapH=(x,y)=>(segD&&segD(x,y)<75)||Math.abs(x-cx)<70&&y>cy,gapV=(x,y)=>(segD&&segD(x,y)<75)||Math.abs(y-cy)<70;
  for(const y of [cy-B,cy+B])for(let x=cx-A+40;x<=cx+A-40;x+=62){if(gapH(x,y)){if(!gapH(x-62,y))wall('w14_t',x-20,y+4,1,[x-46,y-30,x+6,y+4]);continue}if(gapH(x+62,y)&&!gapH(x,y))wall('w14_t',x+30,y+4,1,[x+4,y-30,x+56,y+4]);else wall('w14_h',x,y,1,[x-32,y-22,x+32,y])}
  for(const x of [cx-A,cx+A])for(let y=cy-B+40;y<=cy+B-30;y+=46){if(gapV(x,y)){if(!gapV(x,y-46))wall('w14_t',x,y-6,1,[x-26,y-36,x+26,y-6]);continue}if(gapV(x,y+46)){wall('w14_t',x,y+40,1,[x-26,y+10,x+26,y+40]);continue}wall('w14_v',x,y+24,1,[x-14,y-22,x+14,y+24])}
  for(const [x,y] of [[cx-A,cy-B],[cx+A,cy-B],[cx-A,cy+B],[cx+A,cy+B]])wall('w14_t',x,y+8,1.2,[x-30,y-30,x+30,y+8]);
  rects.push([cx-A-60,cy-B-40,cx+A+60,cy-B+30],[cx-A-60,cy+B-60,cx+A+60,cy+B+20])}
 else{for(const [x,y,k] of [[cx-A-80,cy-60,'td_ban_y'],[cx-A-80,cy+60,'td_ban_y'],[cx+A+80,cy-60,'td_ban_g'],[cx+A+80,cy+60,'td_ban_g']])prop(k,x,y,1.4,6)}
 npcPos.caravan=[cx+A+(tier?130:150),cy+110];prop('td_wagon',cx+A+(tier?230:250),cy+150,1.2,30);
 lights.push({x:cx,y:cy-10,r:300+tier*60});
 // ---- KÖYLER: her biri farklı plan ----
 const vnpcs=[];STL=[];
 villages.forEach((v,vi)=>{const nm=VILN[(zi*3+vi*7)%VILN.length];v.name=nm;const vx=v.x,vy=v.y,ty=v.ty||0,V=v._p||(v._p=vilPlan(v));STL=V.ST.slice();
  const HV=tier===0?['tc_cot_a','tc_cot_b','tc_cot_c','tc_cot_d']:tier===1?['tc_cot_a','tc_cot_d','tb_timber_house_cottage','tb_timber_house_croft','tb_timber_house_gable','tc_cot_b']:['tb_stone_house_cottage','tb_stone_house_lane','tb_stone_house_gable','tb_stone_house_croft','tc_cot_c'],hs=k=>/^tc_/.test(k)?.92:1.4;
  const field=(fx,fy,nw,nh)=>{for(let i=0;i<nw;i++)for(let j=0;j<nh;j++)deco('wheat',fx+i*44,fy+j*32,1);const x0=fx-30,x1=fx+nw*44-10,y0=fy-30,y1=fy+nh*32;
   for(let x=x0+32;x<x1;x+=62){wall('w14_f',x,y0,1,[x-32,y0-8,x+32,y0]);wall('w14_f',x,y1,1,[x-32,y1-8,x+32,y1])}for(let y=y0+30;y<y1-8;y+=30){wall('w14_fv',x0,y,1,[x0-5,y-8,x0+5,y]);wall('w14_fv',x1,y,1,[x1-5,y-8,x1+5,y])}
   rects.push([x0-10,y0-40,x1+10,y1+10]);prop('scarecrow',fx+nw*22,fy+nh*16,1,6,null)};
  let el,inn,vs;
  if(ty===0){// yol köyü: uzun bir sokak boyunca iki sıra ev
   prop('td_well_roof',vx,vy-44,1.2,22);let n=0;for(const side of [0,1])for(let x=vx-360;x<=vx+360;x+=150){if(Math.abs(x-vx)<80)continue;const k=HV[(n++)%HV.length];tryB(k,x+(R()-.5)*16,side?vy+40+pw(k,hs(k))[1]:vy-40,hs(k),14)}
   el=[vx-40,vy+6];inn=[vx+230,vy+4];vs=[vx-240,vy+6];prop('td_stall'+(vi%4),vx-240,vy-48,1.1,22,null);bld('tc_long_e',vx+300,vy-40,.9,null);
   field(vx+470,vy-120,5,4);prop('td_hay_round',vx-470,vy+80,1,16,6);prop('td_woodshed',vx-480,vy-60,1.2,24,6)}
  else if(ty===1){// meydan köyü: yeşil meydan, etrafında halka
   prop('td_well_ring',vx,vy-10,1.3,22);for(const dx of [-70,70])prop('td_bench',vx+dx,vy+70,1.1,10);for(let i=0;i<9;i++){const a=i/9*6.283-1.57,x=vx+Math.cos(a)*300,y=vy+Math.sin(a)*230+60;const k=HV[i%HV.length];tryB(k,x,y,hs(k),12)}
   el=[vx-90,vy+40];inn=[vx+96,vy+40];vs=[vx,vy-100];prop('td_stall'+(vi%4),vx+40,vy-130,1.05,20,null);field(vx-200,vy+330,9,3);prop('td_trough',vx+190,vy+140,1.1,14,6)}
  else{// çiftlik mezrası: uzun evler, ambarlar, geniş tarlalar
   prop('td_well_ring',vx-30,vy-20,1.2,22);tryB('tc_long_f',vx-220,vy-40,1,10);tryB('tc_long_e',vx+210,vy-50,1,10);for(const [dx,dy] of [[-60,-170],[140,-200],[-330,-150],[330,-120],[-20,330]]){const k=HV[Math.floor(R()*HV.length)];tryB(k,vx+dx,vy+dy,hs(k),10)}
   prop('td_haycover',vx+330,vy+60,1.3,26,6);prop('td_woodshed',vx-340,vy+70,1.3,26,6);prop('td_hay_bales',vx+150,vy+120,1.1,20,6);prop('td_cart_open',vx-150,vy+130,1.1,20,6);
   el=[vx+70,vy+20];inn=[vx-120,vy+14];vs=[vx+70,vy+170];field(vx-480,vy+200,8,4);field(vx+140,vy+240,7,4)}
  if(tier>=1)for(let i=0;i<4;i++){const a=i*1.57+.6,x=vx+Math.cos(a)*170,y=vy+Math.sin(a)*120;if(prop('td_lamp',x,y,1.3,5,6))lights.push({x,y:y-55,r:110})}
  lights.push({x:vx,y:vy-10,r:240});
  const eid='el'+zi+'_'+vi;v.ids=[eid,'in'+zi+'_'+vi,'vs'+zi+'_'+vi];npcPos[eid]=el;npcPos['in'+zi+'_'+vi]=inn;npcPos['vs'+zi+'_'+vi]=vs;
  vnpcs.push({id:eid,n:ELDN[(zi+vi)%ELDN.length],role:'elder',hi:nm+' köyüne hoş geldin. Burada herkes birbirini tanır; dertlerimizi de.',quests:(Zn.vq&&Zn.vq[vi])||[]},
   {id:'in'+zi+'_'+vi,n:INNN[(zi+vi)%INNN.length],role:'inn',hi:'Sıcak bir yatak ve sıcak bir çorba. Yorgun görünüyorsun, gezgin.'},
   {id:'vs'+zi+'_'+vi,n:VSHN[(zi*2+vi)%VSHN.length],role:'shop',hi:'Şehre gitmene gerek yok, ne lazımsa bende var.'})});
 vnpcs.push({id:'cv'+zi,n:nm14(600+zi),role:'caravan',quests:['q'+zi+'_car'],hi:'Yollar tehlikeli, mallar değerli. Kervanım yola çıktığında yanında sağlam bir kılıç olsun isterim.'});npcPos['cv'+zi]=npcPos.caravan;
 if(Zn.vq&&Zn.vq.length>villages.length&&vnpcs.length){for(let i=villages.length;i<Zn.vq.length;i++)vnpcs[0].quests=vnpcs[0].quests.concat(Zn.vq[i]);for(const id of vnpcs[0].quests)QS[id].npc=vnpcs[0].id}
 const P={},seen={};for(const n of Zn.npcs){if(npcPos[n.role]&&!seen[n.role]){P[n.id]=npcPos[n.role];seen[n.role]=1}}for(const k in npcPos)if(/^(el|in|vs|cv)\d/.test(k))P[k]=npcPos[k];
 Zn._npcPos=P;Zn._vnpcs=vnpcs;camp.name=Zn.name.split(' ')[0]+' '+CITYN[tier];
 return way}
/* ---------- 5) İKİ TÜCCAR: erzak/binek (sabit mal) + silah/zırh (dönen mal) ---------- */
const SHOP14=[['stone','Güçlendirme Taşı',lv=>60+lv*14,'mat_orb','Eşya basmada kullanılır.'],['dust','Şans Tozu',lv=>150+lv*30,'mat_silk','Basma başarı şansı +%10.'],['charm','Koruma Tılsımı',lv=>600+lv*120,'n_cross_gold_red','+7 üstü basmada eşyanın düşmesini engeller.'],
 ['pwis','Bilgelik İksiri',lv=>80+lv*20,'tome','10 dk +%15 tecrübe (iksir yuvası).'],['pluck','Talih İksiri',lv=>80+lv*20,'ring_gold','10 dk +%25 altın (iksir yuvası).'],['pstr','Güç İksiri',lv=>110+lv*24,'orb_red','10 dk +%10 saldırı (iksir yuvası).'],['pskin','Taşderi İksiri',lv=>110+lv*24,'s_roundsilver','10 dk +%12 savunma (iksir yuvası).']];
const sh14Price=it=>Math.round(it[2](G.Z.lv[0]));
const SHMAT={stone:'Güçlendirme Taşı',dust:'Şans Tozu',charm:'Koruma Tılsımı'},SHPOT={pwis:['xp',.15,'Bilgelik İksiri'],pluck:['gold',.25,'Talih İksiri'],pstr:['atk',.1,'Güç İksiri'],pskin:['def',.12,'Taşderi İksiri']};
const isTail=k=>/tail/i.test(k)||((LPCDL[k]||{}).t==='tail');
function wingRows(kind){const p=G.p;const L=dlOf(['wings','tail']).filter(k=>kind==='tail'?isTail(k):!isTail(k));if(!L.length)return '<p class="mt">Şu an satılık bir şey yok.</p>';
 return '<div class="shoplist wingshop">'+L.map(k=>{const own=(p.wunl||{})[k],pr=WINGP(k);return '<div class="shoprow"><canvas class="wingprev" data-k="'+k+'" width="72" height="72"></canvas><div class="sn"><b style="color:'+(kind==='tail'?'#e8c070':'#c9a0ff')+'">'+esc(trName(k))+'</b><small class="mt">'+(kind==='tail'?'Kuyruk':'Kanat')+' · yalnızca görünüm</small></div>'+(own?'<span class="mt">Sahipsin</span>':'<button class="btn sm" data-act="buywing:'+k+'"'+(p.gold<pr?' disabled':'')+'>'+fmtN(pr)+' altın</button>')+'</div>'}).join('')+'</div>'}
{const _base=shopHTML;shopHTML=function(){const n=G.openNpc||{},gear=n.role==='gear',vil=/^vs\d/.test(n.id||''),p=G.p;
 const T=gear?{al:'⚔ Ekipman',sat:'Eşya Sat',mal:'Malzeme Sat'}:vil?{al:'⚗ Erzak',sat:'Eşya Sat',mal:'Malzeme Sat'}:{al:'⚗ Erzak',bin:'🐎 Binekler',kanat:'Kanatlar',kuyruk:'Kuyruklar',sat:'Eşya Sat',mal:'Malzeme Sat'};
 if(typeof HAS_DL!=='undefined'&&!HAS_DL){delete T.kanat;delete T.kuyruk}
 let tab=G.shopTab||'al';if(!T[tab])tab=G.shopTab='al';
 let h='<div class="tabs">'+Object.keys(T).map(t=>'<button class="tab'+(tab===t?' on':'')+'" data-act="shoptab:'+t+'">'+T[t]+'</button>').join('')+'</div>';
 if(tab==='sat'||tab==='mal'||tab==='bin'){let r=_base.apply(this,arguments);r=r.slice(r.indexOf('</div>')+6);if(tab==='mal')r=r.replace('<button class="chipb" data-act="mselq:all">','<button class="chipb junk" data-act="mselq:junk" data-tx="Hiçbir tarifte, pişirmede ya da görevde kullanılmayan malzemeler">Gereksizler</button><button class="chipb" data-act="mselq:all">');return h+r}
 if(tab==='kanat'||tab==='kuyruk'){setTimeout(paintWings,30);return h+wingRows(tab==='kuyruk'?'tail':'wings')}
 if(gear){h+='<p class="mt">Raflar her gün yenilenir.</p><div class="shoplist">';
  if(!G.shop||!G.shop.length)h+='<p class="mt">Raflar boş.</p>';
  G.shop.forEach((it,i)=>{const d=typeof upDelta==='function'?upDelta(it):null;h+='<div class="shoprow">'+itemCell(it,'x')+'<div class="sn"><b style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</b><small class="mt">'+RAR[it.rar].n+' · Sv '+it.req+' · '+SLOTN[it.slot]+(canUse(it,p)?'':' · <span class="dn">başka sınıf</span>')+(d!=null&&canUse(it,p)?' · <span class="'+(d>0?'ok':'dn')+'">'+(d>0?'▲ daha iyi':'▼ daha zayıf')+'</span>':'')+'</small></div><button class="btn sm" data-act="buy:'+i+'"'+(p.gold<it.price?' disabled':'')+'>'+fmtN(it.price)+'</button></div>'});
  const rr=(12+G.Z.lv[0]*5)*6;return h+'</div><div class="shopfoot"><button class="btn sm ghost" data-act="reroll"'+(p.gold<rr?' disabled':'')+'>Rafları yenile ('+fmtN(rr)+')</button></div>'}
 // erzak
 h+='<h5>İksirler</h5><div class="shoplist">';['hp','mp','cure','rev','elixir'].forEach(k=>{const pr=potPrice(k);h+='<div class="shoprow">'+icoHTML(POTICON[k],32)+'<div class="sn"><b>'+POTN[k]+'</b><small class="mt">Sende: '+p.pot[k]+'</small></div><button class="btn sm" data-act="buyp:'+k+':'+pr+'"'+(p.gold<pr?' disabled':'')+'>'+fmtN(pr)+'</button></div>'});
 for(const it of SHOP14.filter(x=>SHPOT[x[0]])){const pr=sh14Price(it);h+='<div class="shoprow">'+icoHTML(it[3],30)+'<div class="sn"><b>'+it[1]+'</b><small class="mt">'+it[4]+'</small></div><button class="btn sm" data-act="buy14:'+it[0]+'"'+(p.gold<pr?' disabled':'')+'>'+fmtN(pr)+'</button></div>'}
 h+='</div>';if(!vil){h+='<h5>Demirci Malzemeleri</h5><div class="shoplist">';for(const it of SHOP14.filter(x=>SHMAT[x[0]])){const pr=sh14Price(it);h+='<div class="shoprow">'+icoHTML(it[3],28)+'<div class="sn"><b>'+it[1]+'</b><small class="mt">'+it[4]+' Sende ×'+(p.mats[SHMAT[it[0]]]||0)+'</small></div><button class="btn sm" data-act="buy14:'+it[0]+'"'+(p.gold<pr?' disabled':'')+'>'+fmtN(pr)+'</button></div>'}h+='</div>';
  const m=bagMax(p),pr=bagUpPrice(p);h+='<h5>Çanta</h5><div class="bagup"><div class="bgi">🎒</div><div class="sn"><b>Çanta Genişletme</b><small class="mt">Kapasite '+m+' → '+Math.min(BAGMAXC,m+5)+' yuva · en fazla '+BAGMAXC+'</small></div>'+(m>=BAGMAXC?'<span class="ok">En büyük çanta</span>':'<button class="btn sm gold" data-act="bagup"'+(p.gold<pr?' disabled':'')+'>'+fmtN(pr)+' altın</button>')+'</div>'}
 return h}}
function genShop(){const Zn=G.Z,p=G.p,lv=cl(p.lvl,Zn.lv[0],Zn.lv[1]+3);G.shop=[];const sl=['weapon','offhand','helm','chest','legs','boots','gloves','ring','amulet','weapon','chest','ring'];
 for(let i=0;i<12;i++){const r=Math.random(),it=genItem(lv+ri(-1,1),r<.35?0:r<.8?1:r<.97?2:3,sl[i],p.cls);it.price=Math.round(it.value*(it.rar>=3?9:6));G.shop.push(it)}}
// günlük yenilenen raflar
setInterval(()=>{try{const p=G.p;if(!p||!G.Z)return;const d=Math.floor(Date.now()/864e5);if(p.shopDay!==d){p.shopDay=d;genShop()}}catch(e){}},5000);
{const _rn=renderNpc;renderNpc=function(){const n=G.openNpc;if(n&&n.role==='gear'){const B=$('npcBody');_rn.apply(this,arguments);B.innerHTML='<p class="say">“'+n.hi+'”</p>'+shopHTML();return}
 if(n&&n.role==='lockm'){_rn.apply(this,arguments);$('npcBody').innerHTML='<p class="say">“'+n.hi+'”</p>'+lockmHTML();return}return _rn.apply(this,arguments)}}
// demirciden "Malzeme Al" kaldırıldı (taşlar tüccarda)
{const _sm=smithHTML;smithHTML=function(){if(G.smithTab==='mal')G.smithTab='bas';return _sm.apply(this,arguments).replace(/<button class="tab[^"]*" data-act="smithtab:mal">[^<]*<\/button>/,'')}}
/* ---------- 9) KİLİT USTASI, ZORLA AÇMA, USTA MAYMUNCUK ---------- */
const LKM=[['lesson','Kilit Dersi',null,'Kilit Açma bir seviye artar (en fazla 25. seviyeye kadar ders verilir).'],['pick','Usta Maymuncuk ×3',null,'Her kilit denemesinde +1 maymuncuk hakkı.'],['force','Zorla Açma Tekniği',null,'Sandık minioyununa "Zorla Aç" düğmesi eklenir: şansa bağlı, bir deneme hakkı harcar, ödül biraz azalır.']];
const lkPrice=it=>{const L=profGet('lock').lv;return it[0]==='lesson'?Math.round(40*Math.pow(L,1.55)):it[0]==='pick'?Math.round(45+G.Z.lv[0]*6):2500};
function lockmHTML(){const p=G.p,P=profGet('lock');let h='<div class="lkhead"><b>Kilit Açma</b> seviye '+P.lv+' <i style="--w:'+Math.round(P.xp/(P.lv*12)*100)+'%"></i><span>Usta Maymuncuk ×'+(p.mats['Usta Maymuncuk']||0)+'</span></div><div class="shoplist">';
 for(const it of LKM){const pr=lkPrice(it),own=it[0]==='force'&&p.lockForce,cap=it[0]==='lesson'&&P.lv>=25;h+='<div class="shoprow">'+icoHTML({lesson:'tome2',pick:'w_dagger',force:'g_iron'}[it[0]],30)+'<div class="sn"><b>'+it[1]+'</b><small class="mt">'+it[3]+'</small></div>'+(own?'<span class="ok">Öğrenildi</span>':cap?'<span class="mt">Gerisi pratikle gelir</span>':'<button class="btn sm" data-act="lkbuy:'+it[0]+'"'+(p.gold<pr?' disabled':'')+'>'+fmtN(pr)+'</button>')+'</div>'}
 return h+'</div><p class="mt small">Sandıklar haritada gizlidir, yaklaşınca belirir. Her sandıkta 3 deneme hakkın var; hepsi biterse sandık parçalanır.</p>'}
function chReward(c,q){const p=G.p,t=chTier(c),lv=G.Z.lv[1],g=Math.round((10+lv*5)*[1,1.6,2.6,4,6][t]*(1+(q||0)*.3));p.gold+=g;let m='+'+fmtN(g)+' altın';
 if(Math.random()<[.1,.3,.65,1,1][t]){const it=genItem(evLv(lv),Math.max(1,t-(Math.random()<.5?1:0)),undefined,p.cls);giveItem(it);m+=', <span style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</span>'}
 if(t>=3){m+=', '+dropGem(lv)}if(t>=4){addMat('Şans Tozu',1);m+=', Şans Tozu'}return m}
/* ---------- 11) KERVAN: rastgele harita olayı ---------- */
function caravanTick(){}
const carNodes=()=>{const W=G.W;const L=[0];(W.towns||[]).forEach(v=>{const i=vilIdx(v);if(i>=0)L.push(i)});return L};
const nodeName=i=>{const W=G.W,r=W.regions[i];return i===0?W.camp.name:r&&r.vil?r.vil.name:'?'};
function carSpawn(){const W=G.W;if(!W||!W.edges||G.car)return;const L=carNodes();if(L.length<2)return;const a=pick(L);let b=pick(L.filter(x=>x!==a));const path=roadPath(a,b);if(!path||path.length<2)return;
 const total=path.reduce((s,q,k)=>k?s+Math.hypot(q.x-path[k-1].x,q.y-path[k-1].y):0,0);if(total<900)return;
 G.car={id:'cv'+Date.now(),from:nodeName(a),to:nodeName(b),path,seg:0,x:path[0].x,y:path[0].y,hp:100,amb:Math.random()<.7?[.3+Math.random()*.15,.62+Math.random()*.18]:[.45+Math.random()*.2],dist:0,total,face:1,mv:true,helped:0,kill:0};
 feed('<b style="color:#e8c48a">🐎 Kervan yolda:</b> '+G.car.from+' → '+G.car.to,1)}
function carTick(dt){if(G.scene!=='play'||G.bt||!G.W||G.trans)return;const p=G.p;
 if(!G.car){G.carT=(G.carT==null?120+Math.random()*120:G.carT)-dt;if(G.carT<=0){G.carT=360+Math.random()*360;carSpawn()}return}
 const C=G.car;const amb=G.enemies.filter(e=>e.carAmb===C.id&&!e.dead);if(C.ambN!=null&&amb.length<C.ambN){if(Math.hypot(p.x-C.x,p.y-C.y)<900)C.helped=1;C.ambN=amb.length}
 if(amb.length){C.mv=false;for(const e of amb)if(Math.hypot(e.x-C.x,e.y-C.y)<170){C.hp-=dt*1.6;if(Math.random()<dt*1.5)txt(C.x+rnd(-20,20),C.y-80,'-'+Math.ceil(dt*16+1),'#ff7a6a')}
  if(C.hp<=0){feed('<b style="color:#ff6a5a">🐎 Kervan yağmalandı</b> ('+C.from+' → '+C.to+')',1);for(const e of amb)e.carAmb=0;burst(C.x,C.y-20,'#8a6a40',26,200,.9,3);G.car=null}return}
 C.mv=true;let step=52*dt;while(step>0&&C.seg<C.path.length-1){const a=C.path[C.seg+1],dx=a.x-C.x,dy=a.y-C.y,d=Math.hypot(dx,dy);if(d<=step){C.x=a.x;C.y=a.y;C.seg++;step-=d;C.dist+=d}else{C.x+=dx/d*step;C.y+=dy/d*step;C.dist+=step;if(Math.abs(dx)>4)C.face=dx<0?-1:1;step=0}}
 const f=C.dist/Math.max(1,C.total);if(C.amb.length&&f>=C.amb[0]){C.amb.shift();const ms=G.Z.mons.filter(m=>!EN[m].boss&&!EN[m].rare),n=3+Math.floor(Math.random()*2);
  for(let i=0;i<n;i++){const a=Math.random()*6.283,x=C.x+Math.cos(a)*120,y=C.y+Math.sin(a)*90;if(blockedAt(x,y,12))continue;const e=makeMapEnemy(pick(ms),x,y,cl(G.Z.lv[0]+Math.floor(Math.random()*(G.Z.lv[1]-G.Z.lv[0]+1)),1,100),i===0);e.carAmb=C.id;e.hx=C.x;e.hy=C.y;G.enemies.push(e);monPre(e.d)}
  C.ambN=G.enemies.filter(e=>e.carAmb===C.id&&!e.dead).length;C.mv=false;sfx('hiss-big',.35);feed('<b style="color:#ff9a6a">⚔ Kervan pusuya düştü</b> ('+C.from+' → '+C.to+')',1);if(Math.hypot(p.x-C.x,p.y-C.y)<1200)banner('⚔ Pusu!','Haydutlar kervanı sardı')}
 if(C.seg>=C.path.length-1){if(Math.hypot(p.x-C.x,p.y-C.y)<600&&C.kill===0&&!C.helped&&C.ambN==null)C.helped=1;
  if(C.helped){const lv=G.Z.lv[1],R={g:Math.round((40+lv*22)*(1+C.total/5000)*(.5+C.hp/200)),tok:3+Math.floor(lv/15),xp:Math.round(need(p.lvl)*.06)};p.gold+=R.g;addMat('Şeref Nişanı',R.tok);addXp(R.xp);
   let m='+'+fmtN(R.g)+' altın, +'+R.tok+' Şeref Nişanı';if(C.hp>=80&&Math.random()<.25){const it=genItem(lv+1,rollW([0,10,60,27,3,0]),undefined,p.cls);giveItem(it);m+=', <span style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</span>'}
   banner('🐎 Kervan Ulaştı',C.to);toast('Kervanbaşı teşekkür etti: '+m,true);sfx('k2:win',.45);try{qEv('caravan',1)}catch(e){}saveGame()}
  else feed('🐎 Kervan '+C.to+' köyüne ulaştı.',1);G.car=null}}
setInterval(()=>{try{carTick(.1)}catch(e){console.warn(e)}},100);
function drawCaravan(c,C){const t=G.t,f=C.face<0?-1:1,mv=C.mv;const fi=mv?Math.floor(t*9)%6:0;
 const horse=(k,x,y,o)=>{const im=HZ[k];if(!im)return;c.save();c.translate(Math.round(x),Math.round(y-92));if(f<0)c.scale(-1,1);c.drawImage(im,((fi+o)%6)*128,0,128,128,-64,0,128,128);c.restore()};
 drawShadow(c,C.x,C.y,46);drawShadow(c,C.x+f*92,C.y-8,26);drawShadow(c,C.x+f*100,C.y+8,26);
 horse('hz_cart2_w',C.x+f*96,C.y-10,3);
 c.save();c.strokeStyle='#3a2410';c.lineWidth=2;c.beginPath();c.moveTo(C.x+f*40,C.y-22);c.lineTo(C.x+f*70,C.y-34);c.moveTo(C.x+f*40,C.y-12);c.lineTo(C.x+f*76,C.y-22);c.stroke();c.restore();
 c.save();if(f<0){c.translate(C.x*2,0);c.scale(-1,1)}drawProp(c,'td_wagon_r',C.x,C.y+(mv?Math.abs(Math.sin(t*9))*1.2:0),1.15);c.restore();
 horse('hz_cart_w',C.x+f*104,C.y+6,0);
 const ch=G._carGuard;if(ch)[[-80,14],[-40,30]].forEach(([dx,dy],i)=>drawChar(c,ch,'walk',f<0?1:3,mv?1+Math.floor(t*9+i*3)%8:0,C.x+dx*f,C.y+dy,1));
 c.save();c.fillStyle='rgba(0,0,0,.6)';c.fillRect(C.x-40,C.y-128,80,7);c.fillStyle=C.hp>50?'#7be07b':C.hp>25?'#ffd04a':'#ff6a5a';c.fillRect(C.x-39,C.y-127,78*Math.max(0,C.hp)/100,5);c.restore();
 label(c,'Kervan'+(mv?'':' · pusuda!'),C.x,C.y-136,mv?'#e8c48a':'#ff8a6a',11)}
function caravanHTML(){const C=G.car;let h='<div class="qcard"><h6>🐎 Kervan Yolları</h6><p class="mt">Kervanlar şehirle köyler arasında kendi başlarına yol alır. Yolda pusuya düşen bir kervanı korur, kervan da hedefine varırsa kervanbaşı ödülünü verir. Kervanın malı sıfırlanırsa kervan yağmalanır.</p>';
 h+=C?'<p class="ok">Şu an yolda bir kervan var: '+C.from+' → '+C.to+' · mal %'+Math.round(C.hp)+(C.mv?'':' · <span class="dn">pusuda</span>')+'</p>':'<p class="mt">Yolda kervan yok. Yeni kervan '+Math.max(1,Math.ceil((G.carT||60)/60))+' dk içinde çıkar.</p>';return h+'</div>'}
ZONES.forEach((Zn,zi)=>{const q=QS['q'+zi+'_car'];if(q)q.tx='Yolda pusuya düşen bir kervanı koru ve hedefine ulaşmasını sağla.'});
