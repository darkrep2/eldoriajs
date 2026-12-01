/* Eldoria — Savaşçı PoE2 tarzı yetenek ağacı (yalnızca warrior sınıfı) */
(function(){
  const WID='wr_';
  const WCOL={arm:'#d87554',fury:'#e6a744',prot:'#83a9c6',tactics:'#8fb78a'};
  const WNAME={arm:'Silah Ustalığı',fury:'Öfke Yolu',prot:'Öncü / Koruma',tactics:'Savaş Taktikleri'};
  const WDESC={
    arm:'Kanama, zırh delme ve tek hedef infazı. Ağır silah kullanan, hedefi adım adım parçalayan savaşçı.',
    fury:'Saldırı temposu, çoklu vuruş ve can azaldıkça büyüyen yıkım. Risk alıp savaşı hızla bitir.',
    prot:'Kalkan, karşılık verme ve takımın önünde durma. Hasarı yalnızca azaltma; düşmanın hamlesini cezalandır.',
    tactics:'Sersemletme, zayıflatma ve takım desteği. Düşmanın ritmini bozup müttefiklere saldırı fırsatı aç.'
  };

  /* Yeni savaşçı aktifleri: mevcut savaş motorunun desteklediği gerçek etkiler kullanılır. */
  defSk('warrior',[
    ['wrx_arm_cut','Açık Yara',3,.15,'one',{pow:1.25,st:[['bleed',.85,3]]},'Derin bir kesik açar. Kanama üç tur sürer; kanayan hedefler Silah Ustalığı pasiflerinden daha fazla etkilenir.'],
    ['wrx_arm_break','Zırh Parçalayan',10,.19,'one',{pow:1.45,pierce:.45,st:[['defdn',.7,3]]},'Darbe zırhın içinden geçer. Savunmayı üç tur düşürür ve vuruşun bir bölümü zırhı yok sayar.'],
    ['wrx_arm_exec','Cellatın Son Sözü',30,.34,'one',{pow:2.65,exec:.28,bonus:['bleed',1.5]},'Canı %28 altındaki hedefe iki kat infaz hasarı verir. Kanayan hedefe ayrıca %50 hasar ekler.'],
    ['wrx_fury_spin','Kızıl Değirmen',6,.24,'all',{pow:.58,hits:3,st:[['bleed',.25,2]]},'Üç geniş savuruşla bütün düşmanları biçer. Her vuruşun küçük bir kanatma şansı vardır.'],
    ['wrx_fury_roar','Kana Susamışlık',14,.20,'self',{buff:[['atkup',3],['haste',3],['critup',2]]},'Üç tur boyunca saldırı gücünü, hızını ve kritik şansını yükseltir.'],
    ['wrx_fury_burst','Öfke Boşalımı',26,.31,'all',{pow:1.15,det:['bleed',.55]},'Tüm düşmanlara vurur. Kanayan hedeflerin kanamasını tüketerek ek hasar oluşturur.'],
    ['wrx_prot_oath','Siper Yemini',4,.17,'self',{buff:[['shield',4],['defup',3],['taunt',2]]},'Kendine kalkan kurar, savunmanı artırır ve düşmanların dikkatini üzerine çekersin.'],
    ['wrx_prot_slam','Kalkan Sarsıntısı',12,.23,'all',{pow:.78,el:'earth',st:[['stun',.38,1]]},'Yere yayılan sarsıntı bütün düşmanlara hasar verir ve sersemletme şansı taşır.'],
    ['wrx_prot_last','Son Hat',28,.29,'allies',{buff:[['shield',3],['defup',3],['regen',2]]},'Bütün takıma kalkan, savunma ve iki turluk yenilenme sağlar.'],
    ['wrx_tac_hook','Kanca Darbesi',8,.17,'one',{pow:1.2,st:[['slow',.8,2],['defdn',.35,2]]},'Hedefi dengesiz yakalar; iki tur yavaşlatır ve savunmasını düşürür.'],
    ['wrx_tac_banner','İleri!',18,.25,'allies',{buff:[['atkup',3],['haste',3]]},'Savaş narasıyla bütün takımın saldırı gücünü ve hızını üç tur artırır.'],
    ['wrx_tac_riposte','Ritim Kıran',32,.28,'one',{pow:.82,hits:2,st:[['stun',.32,1],['defdn',.45,2]]},'Arka arkaya iki hassas darbe indirir. İkinci darbe hedefin savunma düzenini bozar.']
  ]);
  for(const id of ['wrx_arm_cut','wrx_arm_break','wrx_arm_exec','wrx_fury_spin','wrx_fury_roar','wrx_fury_burst','wrx_prot_oath','wrx_prot_slam','wrx_prot_last','wrx_tac_hook','wrx_tac_banner','wrx_tac_riposte']){
    const s=SKX[id];s._b9=s.id.includes('_arm_')?'arm':s.id.includes('_fury_')?'fury':s.id.includes('_prot_')?'prot':'tactics';
    if(!SK.warrior.some(x=>x.id===id))SK.warrior.push(s);
  }
  SK.warrior.sort((a,b)=>a.lv-b.lv);

  function wn(id,kind,n,lv,req,max,d,fx,act,x,y,links,rune){
    return {id:WID+id,kind,n,lv,req,max,d,fx:fx||{},act:act||null,x,y,links:links||[],rune:rune||'a',b:null,cls:'warrior'};
  }
  function branch(k,n,c,d,nodes){
    nodes.forEach(x=>{x.b=k;x.cls='warrior';x.tier=typeof tierOf==='function'?tierOf(x.lv):0;CTALN[x.id]=x});
    return {k,n,c,d,nodes,tiers:[...new Set(nodes.map(x=>x.tier))].sort((a,b)=>a-b)};
  }

  const arm=branch('arm',WNAME.arm,WCOL.arm,WDESC.arm,[
    wn('arm_root','pas','Çelik El',1,0,3,'Her kademe saldırı gücünü %2 artırır. Silah Ustalığı yolunun temelidir.',{atkP:.02},null,500,55,['arm_cut','arm_keen'],'a'),
    wn('arm_cut','act','Açık Yara',3,0,1,SKX.wrx_arm_cut.d,{},'wrx_arm_cut',300,160,['arm_blood','arm_break'],'ex'),
    wn('arm_keen','pas','Keskin Ağız',4,0,3,'Her kademe kritik vuruş hasarını %10 artırır.',{critd:10},null,700,160,['arm_pierce','arm_edge'],'cr'),
    wn('arm_blood','pas','Derin Kesik',8,2,3,'Her kademe kanama ve yanık hasarını %8 artırır.',{dot:.08},null,170,275,['arm_break'],'dt'),
    wn('arm_break','act','Zırh Parçalayan',10,2,1,SKX.wrx_arm_break.d,{},'wrx_arm_break',420,275,['arm_cell','arm_pierce'],'pi'),
    wn('arm_edge','pas','Zırh Okuyucu',12,2,3,'Her kademe zırh delme oranına %3 ekler.',{pierce:.03},null,700,275,['arm_pierce','arm_cell'],'cd'),
    wn('arm_pierce','pas','Açık Nokta',16,5,3,'Her kademe kritik şansını %1,5 artırır.',{crit:1.5},null,830,385,['arm_cell'],'cr'),
    wn('arm_cell','act','Cellatın Son Sözü',30,9,1,SKX.wrx_arm_exec.d,{},'wrx_arm_exec',520,430,['arm_finish','arm_bloodlust'],'ex'),
    wn('arm_finish','pas','Cellat İçgüdüsü',20,5,3,'Her kademe infaz eşiğini %2 yükseltir.',{exP:.02},null,290,430,['arm_master'],'bo'),
    wn('arm_bloodlust','pas','Kan Payı',22,5,3,'Her kademe can çalma oranına %1 ekler.',{life:1},null,760,430,['arm_master'],'li'),
    wn('arm_master','pas','Avcı Disiplini',24,9,2,'Boss düşmanlara verilen hasar her kademede %4 artar.',{boss:.04},null,350,555,['arm_cellar'],'bo'),
    wn('arm_cellar','pas','Son Bileme',28,9,3,'Her kademe saldırı gücünü %3 artırır.',{atkP:.03},null,680,555,[],'cd')
  ]);

  const fury=branch('fury',WNAME.fury,WCOL.fury,WDESC.fury,[
    wn('fury_root','pas','Savaş Nabzı',1,0,3,'Her kademe kritik şansını %1 artırır.',{crit:1},null,500,55,['fury_spin','fury_heat'],'cr'),
    wn('fury_spin','act','Kızıl Değirmen',6,0,1,SKX.wrx_fury_spin.d,{},'wrx_fury_spin',300,160,['fury_rhythm','fury_roar'],'cd'),
    wn('fury_heat','pas','Ateşli Kan',4,0,3,'Her kademe saldırı hızını 1 artırır.',{spd:1},null,700,160,['fury_rhythm','fury_feral'],'fi'),
    wn('fury_rhythm','pas','Kesintisiz Ritim',8,2,3,'Her kademe çift vuruş ihtimaline %3 ekler.',{dbl:.03},null,170,275,['fury_roar'],'ct'),
    wn('fury_roar','act','Kana Susamışlık',14,2,1,SKX.wrx_fury_roar.d,{},'wrx_fury_roar',420,275,['fury_blood','fury_feral'],'li'),
    wn('fury_feral','pas','Yaralı Hayvan',12,2,3,'Canın %35 altındayken her kademe %4 ek hasar kazanırsın.',{low:.04},null,700,275,['fury_blood','fury_burst'],'lo'),
    wn('fury_blood','pas','Kanlı Tempo',16,5,3,'Her kademe kanama/yanık hasarını %7 artırır.',{dot:.07},null,830,385,['fury_burst'],'dt'),
    wn('fury_burst','act','Öfke Boşalımı',26,9,1,SKX.wrx_fury_burst.d,{},'wrx_fury_burst',520,430,['fury_victory','fury_reckless'],'fi'),
    wn('fury_victory','pas','Zafer Sarhoşluğu',18,5,3,'Düşman öldürdüğünde her kademe %2 can yenilersin.',{kill:.02},null,290,430,['fury_master'],'li'),
    wn('fury_reckless','pas','Gözü Kara',20,5,3,'Her kademe saldırı gücünü %2, savunma kaybını artırmadan yükseltir.',{atkP:.02},null,760,430,['fury_master'],'a'),
    wn('fury_master','pas','Kırmızı Çizgi',24,9,3,'Her kademe kritik hasarını %8 artırır.',{critd:8},null,350,555,['fury_last'],'cr'),
    wn('fury_last','pas','Son Kıvılcım',30,9,2,'Canın %25 altındayken her kademe kaçınmanı %3 artırır.',{eva:3},null,680,555,[],'ev')
  ]);

  const prot=branch('prot',WNAME.prot,WCOL.prot,WDESC.prot,[
    wn('prot_root','pas','Sarsılmaz Duruş',1,0,3,'Her kademe azami canı %2 artırır.',{hpP:.02},null,500,55,['prot_oath','prot_hide'],'hp'),
    wn('prot_oath','act','Siper Yemini',4,0,1,SKX.wrx_prot_oath.d,{},'wrx_prot_oath',300,160,['prot_hide','prot_thorn'],'df'),
    wn('prot_hide','pas','Kalın Zırh',5,0,3,'Her kademe savunmayı %2 artırır.',{defP:.02},null,700,160,['prot_thorn','prot_wall'],'df'),
    wn('prot_thorn','pas','Dikenli Karşılık',8,2,3,'Aldığın hasarın her kademede %3 daha fazlasını saldırana yansıtırsın.',{thorns:.03},null,170,275,['prot_slam'],'th'),
    wn('prot_slam','act','Kalkan Sarsıntısı',12,2,1,SKX.wrx_prot_slam.d,{},'wrx_prot_slam',420,275,['prot_regen','prot_wall'],'ct'),
    wn('prot_wall','pas','Muhafız Refleksi',14,2,3,'Her kademe karşı saldırı ihtimalini %4 artırır.',{ctr:.04},null,700,275,['prot_regen','prot_last'],'ct'),
    wn('prot_regen','pas','Savaşta Nefes',18,5,3,'Her kademe savaşta tur başına %1 can yenilenmesi sağlar.',{regen:.01},null,830,385,['prot_last'],'rg'),
    wn('prot_last','act','Son Hat',28,9,1,SKX.wrx_prot_last.d,{},'wrx_prot_last',520,430,['prot_stone','prot_guard'],'hp'),
    wn('prot_stone','pas','Taş Gibi',20,5,3,'Her kademe azami canı %3 artırır.',{hpP:.03},null,290,430,['prot_guard'],'hp'),
    wn('prot_guard','pas','Kırılmaz İrade',22,5,3,'Her kademe savunmayı %3 artırır.',{defP:.03},null,760,430,['prot_master'],'df'),
    wn('prot_master','pas','Geri Adım Yok',26,9,3,'Her kademe sersemletme ve yavaşlatma uygulama şansını %4 artırır.',{stCh:.04},null,350,555,['prot_veteran'],'st'),
    wn('prot_veteran','pas','Eski Muhafız',32,9,2,'Her kademe azami canı %2,5 artırır.',{hpP:.025},null,680,555,[],'bo')
  ]);

  const tactics=branch('tactics',WNAME.tactics,WCOL.tactics,WDESC.tactics,[
    wn('tactics_root','pas','Saha Sezgisi',1,0,3,'Her kademe savaşın ilk turundaki hasarını %2 artırır.',{first:.02},null,500,55,['tactics_hook','tactics_focus'],'ki'),
    wn('tactics_hook','act','Kanca Darbesi',8,0,1,SKX.wrx_tac_hook.d,{},'wrx_tac_hook',300,160,['tactics_weak','tactics_banner'],'pi'),
    wn('tactics_focus','pas','Ölçülü Hamle',5,0,3,'Her kademe kritik hasarını %7 artırır.',{critd:7},null,700,160,['tactics_weak','tactics_open'],'cr'),
    wn('tactics_weak','pas','Açık Verdirme',10,2,3,'Sersemletme ve zayıflatma şansına her kademede %4 ekler.',{stCh:.04},null,170,275,['tactics_banner'],'st'),
    wn('tactics_banner','act','İleri!',18,2,1,SKX.wrx_tac_banner.d,{},'wrx_tac_banner',420,275,['tactics_open','tactics_riposte'],'bo'),
    wn('tactics_open','pas','Komutanın Gözü',14,2,3,'Her kademe zırh delme oranına %2 ekler.',{pierce:.02},null,700,275,['tactics_opening','tactics_riposte'],'pi'),
    wn('tactics_opening','pas','İlk Fırsat',16,5,3,'Her kademe ilk tur hasarını %3 artırır.',{first:.03},null,830,385,['tactics_riposte'],'fi'),
    wn('tactics_riposte','act','Ritim Kıran',32,9,1,SKX.wrx_tac_riposte.d,{},'wrx_tac_riposte',520,430,['tactics_veteran','tactics_scout'],'ct'),
    wn('tactics_veteran','pas','Tecrübeli Komutan',20,5,3,'Her kademe hızını 1 artırır.',{spd:1},null,290,430,['tactics_master'],'ki'),
    wn('tactics_scout','pas','Zayıf Nokta',22,5,3,'Her kademe kritik şansını %1 artırır.',{crit:1},null,760,430,['tactics_master'],'cr'),
    wn('tactics_master','pas','Birlikte Saldır',26,9,3,'Her kademe takımın saldırı gücüne %2 katkı sağlar.',{atkP:.02},null,350,555,['tactics_final'],'a'),
    wn('tactics_final','pas','Savaşın Akışı',34,9,2,'Her kademe kaynak yenilenmesini %2 artırır.',{mpT:.02},null,680,555,[],'mp')
  ]);

  /* Mevcut savaşçı temel yeteneklerini de kaybetme: yeni ağaçta erişilebilir düğümler olarak tut. */
  const legacy={arm:['w1','w8','w10','w11','w14'],fury:['w3','w5','w12'],prot:['w2','w4','w7','w13'],tactics:['w6','w9']};
  for(const B of [arm,fury,prot,tactics]){
    const ids=legacy[B.k]||[];
    ids.forEach((id,i)=>{
      const s=SKX[id];if(!s)return;
      s._b9=B.k;
      const x=120+(i%3)*360,y=620+Math.floor(i/3)*115;
      const n=wn('legacy_'+id,'act',s.n,s.lv,i===0&&s.lv===1?0:Math.min(9,2+Math.floor(i/2)*2),1,s.d,{},id,x,y,[], 'a');
      n.tier=tierOf(n.lv);n.b=B.k;n.cls='warrior';B.nodes.push(n);CTALN[n.id]=n;
    });
    B.nodes.sort((a,b)=>a.tier-b.tier||a.lv-b.lv);
    B.tiers=[...new Set(B.nodes.map(n=>n.tier))].sort((a,b)=>a-b);
  }

  /* Eski ortak yol ve alt sınıf dalları korunur; yalnızca savaşçının üç eski ana dalı yenilenir. */
  const keep=(T9.warrior||[]).filter(b=>!['arm','fury','prot'].includes(b.k));
  for(const id of Object.keys(CTALN))if(CTALN[id]&&CTALN[id].cls==='warrior'&&['arm','fury','prot'].includes(CTALN[id].b))delete CTALN[id];
  T9.warrior=[arm,fury,prot,tactics].concat(keep);
  for(const b of [arm,fury,prot,tactics])for(const n of b.nodes)CTALN[n.id]=n;
  for(const b of keep)for(const n of b.nodes){n.cls='warrior';n.b=b.k;CTALN[n.id]=n}

  /* Eski dal puanları otomatik iade edilir; önceden öğrenilmiş temel yetenekler ücretsiz kalır. */
  function warriorNodeStatus(p,n){return t9Can(p,n)}
  function ensureGraph(B){
    const ns=B.nodes;
    if(ns.every(n=>Number.isFinite(n.x)&&Number.isFinite(n.y)))return;
    const rows=Math.max(1,Math.ceil(ns.length/4));
    ns.forEach((n,i)=>{
      n.x=170+(i%4)*220;
      n.y=75+Math.floor(i/4)*(480/Math.max(1,rows-1));
      n.links=n.links||[];
      if(i>=4)n.links.push(ns[i-4].id.replace(WID,''));
    });
  }
  function graphMarkup(p,B,sel){
    ensureGraph(B);
    const byShort={};B.nodes.forEach(n=>byShort[n.id.replace(WID,'')]=n);
    let edges='';
    for(const n of B.nodes)for(const id of (n.links||[])){
      const to=byShort[id];if(!to)continue;
      const active=(p.tal[n.id]||0)>0&&(p.tal[to.id]||0)>0;
      const mx=(n.x+to.x)/2,my=(n.y+to.y)/2;
      edges+='<path class="wedge'+(active?' lit':'')+'" d="M '+n.x+' '+n.y+' L '+mx+' '+my+' L '+to.x+' '+to.y+'"/>';
    }
    let nodes='';
    for(const n of B.nodes){
      const r=p.tal[n.id]||0,st=warriorNodeStatus(p,n);
      nodes+='<button class="wnode '+n.kind+(r?' on':'')+(st==='ok'?' can':'')+(st!=='ok'&&!r?' lk':'')+(n.id===sel.id?' sel':'')+'" style="left:'+(n.x/10)+'%;top:'+(n.y/9.0)+'%;--wc:'+B.c+'" data-act="t9n:'+n.id+'"'+(n.act?' data-skt="'+n.act+'"':' data-tx="'+txa(n.n+' — '+n.d)+'"')+' title="'+esc(n.n)+'"><span class="wicon">'+t9Ico(n,42)+'</span>'+(n.max>1?'<i>'+r+'/'+n.max+'</i>':'')+'</button>';
    }
    return '<div class="warrior-map"><div class="warrior-graph"><svg class="warrior-links" viewBox="0 0 1000 900" preserveAspectRatio="none" aria-hidden="true">'+edges+'</svg>'+nodes+'</div></div>';
  }
  const oldTalHTML=talHTML;
  talHTML=function(){
    if(!G.p||G.p.cls!=='warrior')return oldTalHTML.apply(this,arguments);
    const p=G.p;t9Ensure(p);const brs=T9.warrior,T=p.tal,free=talPts(p)-talSpent(p);
    let bk=G.t9b;if(!brs.some(b=>b.k===bk))bk='arm';
    const B=brs.find(b=>b.k===bk);G.t9b=bk;
    let h='<div class="t9 warrior-tree"><div class="t9top"><div class="t9pt"><b>'+free+'</b><span>boş puan</span></div><div class="t9tx mt">Bir dalda ilerlemek için o dala puan yatır. Düğümler farklı savaş tarzları açar; seçili düğümün tüm etkileri sağda görünür.</div><button class="btn sm ghost" data-act="talreset"'+(talSpent(p)?'':' disabled')+'>Sıfırla · '+fmtN(talResetCost())+' altın</button></div>';
    h+='<div class="t9tabs warrior-tabs">';
    for(const b of brs){
      if(b.sub&&p.sub&&p.sub!==b.sub)continue;
      const sp=talSpent(p,b.k),tot=b.nodes.reduce((a,n)=>a+n.max,0),op=t9BrOpen(p,b),av=op&&free>0&&b.nodes.some(n=>t9Can(p,n)==='ok');
      h+='<button class="t9tab'+(b.k===bk?' on':'')+(op?'':' lk')+'" style="--tc:'+b.c+'" data-act="t9b:'+b.k+'"><b>'+b.n+'</b><small>'+(b.sub&&!p.sub?'Uzmanlık · Sv 30':sp+' puan')+'</small><i style="width:'+Math.round(sp/Math.max(1,tot)*100)+'%"></i>'+(av?'<em></em>':'')+'</button>';
    }
    h+='</div><div class="t9main warrior-main"><div class="warrior-board"><div class="warrior-boardhead"><b>'+B.n+'</b><span>'+B.d+'</span></div>';
    if(B.sub&&!p.sub)h+='<div class="t9cq">'+classQuestHTML()+'</div>';
    let sel=CTALN[G.t9n];if(!sel||sel.b!==B.k)sel=B.nodes.find(n=>t9Can(p,n)==='ok')||B.nodes[0];G.t9n=sel.id;
    h+=graphMarkup(p,B,sel)+'</div><div class="t9side warrior-detail">'+t9Detail(p,sel,B)+'<div class="t9sum"><h5>Yatırımların</h5>'+brs.filter(b=>talSpent(p,b.k)).map(b=>'<div><span style="color:'+b.c+'">'+b.n+'</span><b>'+talSpent(p,b.k)+'</b></div>').join('')+'<p class="mt">Toplam '+talPts(p)+' puan · '+(talPts(p)-free)+' harcandı</p></div></div></div></div>';
    return h;
  };
})();