/* Eldoria — Savaşçı için PoE2 esintili serbest yetenek ağı.
   Yalnızca sunumu değiştirir; warrior_talents.js içindeki yetenekleri,
   puanlama, kayıt, uzmanlık ve savaş hesaplarını kullanmaya devam eder. */
(function(){
 if(typeof T9==='undefined'||!T9.warrior||typeof t9Can!=='function'||typeof t9Detail!=='function')return;
 function layout(B){
  const nodes=B.nodes||[],tiers=[...new Set(nodes.map(n=>n.tier||0))].sort((a,b)=>a-b);
  const groups=tiers.map(t=>nodes.filter(n=>(n.tier||0)===t));
  const pos=new Map();
  groups.forEach((g,ri)=>{
   const y=75+ri*(470/Math.max(1,groups.length-1));
   const mid=(g.length-1)/2;
   g.forEach((n,i)=>{
    // Winding lanes make each specialization feel like a branching constellation,
    // not a stack of straight horizontal rows.
    const wave=Math.sin((ri*.82)+(i*.9))*105;
    const spread=(i-mid)*Math.min(205,410/Math.max(1,g.length-1));
    pos.set(n.id,{x:500+spread+wave,y:y+((i%2)?16:-16)});
   });
  });
  return {nodes,tiers,pos};
 }
 function warriorGraph(p,B,selected){
  const L=layout(B),byId=new Map(L.nodes.map(n=>[n.id,n]));
  let edges='';
  for(let ri=0;ri<L.tiers.length-1;ri++){
   const a=L.nodes.filter(n=>(n.tier||0)===L.tiers[ri]);
   const b=L.nodes.filter(n=>(n.tier||0)===L.tiers[ri+1]);
   a.forEach((n,i)=>{
    const from=L.pos.get(n.id);
    // Each node connects to up to two nodes in the next tier.
    const targets=b.length===1?[b[0]]:[b[Math.min(b.length-1,Math.floor(i*b.length/Math.max(1,a.length)))],b[Math.min(b.length-1,Math.floor(i*b.length/Math.max(1,a.length))+1)]];
    targets.forEach(to=>{
     if(!to||to.id===n.id)return;
     const end=L.pos.get(to.id),midX=(from.x+end.x)/2,midY=(from.y+end.y)/2;
     const active=(p.tal[n.id]||0)>0&&(p.tal[to.id]||0)>0;
     edges+='<path class="wp2-edge'+(active?' active':'')+'" d="M '+from.x+' '+from.y+' L '+midX+' '+midY+' L '+end.x+' '+end.y+'"/>';
    });
   });
  }
  let buttons='';
  for(const n of L.nodes){
   const q=L.pos.get(n.id),rank=p.tal[n.id]||0,state=t9Can(p,n);
   buttons+='<button class="wp2-node '+n.kind+(rank?' learned':'')+(state==='ok'?' available':'')+(state!=='ok'&&!rank?' locked':'')+(selected.id===n.id?' selected':'')+(n.big?' keystone':'')+'" style="left:'+(q.x/10)+'%;top:'+(q.y/6.2)+'%;--branch:'+B.c+'" data-act="t9n:'+n.id+'"'+(n.act?' data-skt="'+n.act+'"':' data-tx="'+txa(n.n+' — '+(n.d||''))+'"')+' title="'+esc(n.n)+'"><span class="wp2-glyph">'+t9Ico(n,n.big?48:40)+'</span>'+(n.max>1?'<i>'+rank+'/'+n.max+'</i>':'')+'<small>'+esc(n.n)+'</small></button>';
  }
  return '<div class="wp2-map"><div class="wp2-canvas"><svg class="wp2-lines" viewBox="0 0 1000 620" preserveAspectRatio="none" aria-hidden="true">'+edges+'</svg>'+buttons+'</div></div>';
 }
 function warriorTree(){
  const p=G.p;t9Ensure(p);
  const branches=T9.warrior.filter(b=>!b.sub||!p.sub||b.sub===p.sub);
  let key=G.t9b;if(!branches.some(b=>b.k===key))key='arm';
  const B=branches.find(b=>b.k===key)||branches[0];G.t9b=B.k;
  const free=talPts(p)-talSpent(p);
  let selected=CTALN[G.t9n];if(!selected||selected.b!==B.k)selected=B.nodes.find(n=>t9Can(p,n)==='ok')||B.nodes[0];G.t9n=selected.id;
  let h='<div class="wp2-warrior"><div class="wp2-top"><div class="wp2-points"><b>'+free+'</b><small>BOŞ PUAN</small></div><div class="wp2-intro"><b>Savaşçı yetenek ağı</b><span>Bağlantılı düğümler arasında kendi savaş tarzını kur. Dalların içindeki farklı yolları keşfet.</span></div><button class="btn sm ghost" data-act="talreset"'+(talSpent(p)?'':' disabled')+'>Tümünü sıfırla · '+fmtN(talResetCost())+' altın</button></div>';
  h+='<div class="wp2-tabs">';
  for(const b of branches){
   const spent=talSpent(p,b.k),total=b.nodes.reduce((sum,n)=>sum+n.max,0),open=!b.sub||p.sub===b.sub;
   const available=open&&free>0&&b.nodes.some(n=>t9Can(p,n)==='ok');
   h+='<button class="wp2-tab'+(b.k===B.k?' active':'')+(open?'':' locked')+'" style="--branch:'+b.c+'" data-act="t9b:'+b.k+'"><b>'+esc(b.n)+'</b><small>'+ (b.sub&&!p.sub?'Uzmanlık · Sv 30':spent+' puan')+'</small><i style="width:'+Math.round(spent/Math.max(1,total)*100)+'%"></i>'+(available?'<em></em>':'')+'</button>';
  }
  h+='</div><div class="wp2-content"><section class="wp2-board"><header><b>'+esc(B.n)+'</b><span>'+esc(B.d||'Bu yolda kendi savaş tarzını oluştur.')+'</span></header>';
  if(B.sub&&!p.sub)h+='<div class="t9cq">'+classQuestHTML()+'</div>';
  h+=warriorGraph(p,B,selected)+'</section><aside class="wp2-details">'+t9Detail(p,selected,B)+'<div class="t9sum"><h5>Yetenek dağılımın</h5>'+branches.filter(b=>talSpent(p,b.k)).map(b=>'<div><span style="color:'+b.c+'">'+esc(b.n)+'</span><b>'+talSpent(p,b.k)+'</b></div>').join('')+'<p class="mt">Toplam '+talPts(p)+' puan · '+(talPts(p)-free)+' harcandı</p></div></aside></div></div>';
  return h;
 }
 const previous=talHTML;
 talHTML=function(){if(G.p&&G.p.cls==='warrior')return warriorTree();return previous.apply(this,arguments)};
})();