/* ==== Eldoria 4.4: yetenek derinliği (bekleme + uzmanlaşma), yetenek kitabı, keşif, balıkçılık, av ustalığı, binek ==== */

/* ---------- 1) BEKLEME SÜRELERİ & UZMANLAŞMA ---------- */
function skBaseCd(s){if(s.cd!=null)return s.cd;if(s.revive)return 4;if(s.healAll)return 5;if(s.call)return 3;
 if(s.buff&&!s.pow)return s.tgt==='allies'?4:3;if(s.heal&&!s.pow)return s.tgt==='allies'?2:1;if(s.scan)return 0;
 if(s.pow){const tot=s.pow*(s.hits||1)*(s.tgt==='all'?1.6:1);return tot>=3.4?4:tot>=2.5?3:tot>=1.8?2:tot>=1.3?1:0}return 0}
const SKM_A={pow:['Güç','Hasar/şifa +%20'],eff:['Verim','Maliyet -%30'],cd:['Çeviklik','Bekleme -1 tur'],crit:['Keskinlik','Bu yetenekte kritik şansı +%20']};
const SKM_B={elem:['Element Yükü','Elementine göre durum uygular (yanma, donma, ıslaklık, zehir...)'],hit:['Çoklu Darbe','+1 vuruş, toplam hasar +%25'],exec:['İnfazcı','Canı %30 altındaki hedeflere ×2'],
 ext:['Uzun Etki','Etkiler +2 tur sürer'],cure:['Arındırma','Ayrıca kötü etkileri temizler ve yenilenme verir'],wide:['Yayılım','Tek hedef yerine tüm takıma uygulanır']};
const ELST={fire:['burn',.55,3],ice:['freeze',.3,1],thun:['stun',.25,1],wind:['wet',.7,4],earth:['defdn',.6,3],dark:['poison',.6,4],holy:['blind',.45,2],phys:['bleed',.5,3]};
function skmOpts(s){const dmg=s.pow>0;const A=['pow','eff',skBaseCd(s)>0?'cd':'crit'];const B=dmg?['elem','hit','exec']:(s.buff?['ext',s.tgt==='self'?'wide':'cure']:['cure','ext']);return{A,B}}
function skmApply(o,m){if(!m)return o;
 if(m.a==='pow'){if(o.pow)o.pow=+(o.pow*1.2).toFixed(2);if(o.heal)o.heal=+(o.heal*1.2).toFixed(2)}
 if(m.a==='eff')o.cost=Math.max(1,Math.round(o.cost*.7));if(m.a==='crit')o.critB=(o.critB||0)+20;
 if(m.b==='elem'&&o.pow){const e=ELST[o.el||'phys'];if(e)o.st=(o.st||[]).concat([e])}
 if(m.b==='hit'&&o.pow){const h=o.hits||1;o.pow=+(o.pow*h/(h+1)*1.25).toFixed(2);o.hits=h+1}
 if(m.b==='exec'&&o.pow)o.exec=Math.max(o.exec||0,.3);
 if(m.b==='ext'&&o.buff)o.buff=o.buff.map(([k,d])=>[k,d+2]);
 if(m.b==='cure'){o.cure=1;o.buff=(o.buff||[]).concat([['regen',3]])}
 if(m.b==='wide'&&o.tgt==='self')o.tgt='allies';
 return o}
{const _hs=heroSkills;heroSkills=function(p){return _hs(p).map(o=>{const m=p.skm&&p.skm[o.id];skmApply(o,m);o.cd=Math.max(0,skBaseCd(SKX[o.id]||o)-(m&&m.a==='cd'?1:0));return o})}}
function cdLeft(u,s){return (u.cdl&&u.cdl[s.id])||0}
function cdTick(u){if(u.cdl)for(const k in u.cdl)if(u.cdl[k]>0)u.cdl[k]--}
function cdUse(u,s){if(s&&s.cd){u.cdl=u.cdl||{};u.cdl[s.id]=s.cd+1}}

/* ---------- 2) YETENEK KİTABI ---------- */
const skType=s=>s.revive?'Diriltme':s.heal&&!s.pow?'Şifa':s.buff&&!s.pow?'Güçlendirme':s.call?'Çağırma':s.tgt==='all'?'Alan Hasarı':s.st&&s.st.some(x=>['stun','freeze','sleep'].includes(x[0]))?'Kontrol':'Tek Hedef';
const skCat=s=>{const t=skType(s);return t==='Alan Hasarı'?'aoe':t==='Tek Hedef'||t==='Kontrol'?'one':'sup'};
function skApprox(p,s){if(!s.pow)return null;return Math.round(p.atk*s.pow*(s.hits||1)*.9)}
function pips(r,max){let h='<span class="pips">';for(let i=1;i<=max;i++)h+='<i class="'+(i<=r?'on':'')+(i===3||i===5?' m':'')+'"></i>';return h+'</span>'}
function skBookHTML(){const p=G.p,L=p.load,max=loadSlots(p),f=G.skF||'all',cls=CLS[p.cls];const all=classSkills(p);
 let sel=G.skSel&&SKX[G.skSel]?SKX[G.skSel]:(all.find(s=>p.sk[s.id])||all[0]);G.skSel=sel&&sel.id;
 let h='<div class="sbook"><div class="sbl">';
 h+='<div class="sbsec"><h5>Hazır Yetenekler <small class="mt">'+L.length+'/'+max+' yuva</small></h5><div class="sload">';
 for(let i=0;i<max;i++){const id=L[i],s=id&&SKX[id];h+=s?'<button class="sls el_'+(s.el||'phys')+'" data-act="sksel:'+id+'" data-skt="'+id+'"><em>'+(i+1)+'</em>'+icoHTML(skillIcon(s,cls.style),40)+'<small>'+s.n+'</small></button>':'<div class="sls empty"><em>'+(i+1)+'</em><small>Boş</small></div>'}
 h+='</div></div>';
 h+='<div class="sbsec"><h5>Pasifler <small class="mt">'+Object.keys(p.ps).length+' öğrenildi</small></h5><div class="spas">'+(Object.keys(p.ps).length?Object.keys(p.ps).map(id=>PSX[id]).filter(Boolean).map(s=>'<div class="spa on" data-tx="'+txa(s.n+' — '+s.d)+'"><b>'+s.n+'</b><small>'+s.d+'</small></div>').join(''):'<p class="mt">Henüz pasif öğrenmedin. Kamptaki Yetenek Ustası öğretir.</p>')+'</div></div>';
 h+='<div class="sbsec"><div class="sfil">'+[['all','Tümü'],['one','Tek Hedef'],['aoe','Alan'],['sup','Destek'],['new','Öğrenilmemiş']].map(([k,n])=>'<button class="tab sm'+(f===k?' on':'')+'" data-act="skf:'+k+'">'+n+'</button>').join('')+'</div><div class="sgridb">';
 const list=all.filter(s=>f==='new'?!p.sk[s.id]:(p.sk[s.id]&&(f==='all'||skCat(s)===f)));
 for(const s of list){const r=p.sk[s.id]||0,on=L.includes(s.id),lock=s.lv>p.lvl,c=EL[s.el]&&s.pow?EL[s.el].c:'#d8c9a8',cd=skBaseCd(s);
  h+='<button class="scard'+(on?' on':'')+(r?'':' unl')+(lock?' lock':'')+(sel&&sel.id===s.id?' sel':'')+'" style="--ec:'+c+'" data-act="sksel:'+s.id+'">'+icoHTML(skillIcon(s,cls.style),40)+'<span class="sct"><b>'+s.n+'</b><small>'+skType(s)+(cd?' · ⌛'+cd:'')+'</small>'+(r?pips(r,SKRANK):'<small class="mt">Sv '+s.lv+' · '+fmtN(skPrice(s,0))+' altın</small>')+'</span>'+(on?'<i class="eq">✔</i>':'')+'</button>'}
 if(!list.length)h+='<p class="mt">Bu filtrede yetenek yok.</p>';
 h+='</div></div></div><div class="sbr">'+(sel?skDetailHTML(sel):'')+'</div></div>';
 return h}
function skDetailHTML(s){const p=G.p,r=p.sk[s.id]||0,cls=CLS[p.cls],c=EL[s.el]&&s.pow?EL[s.el].c:'#d8c9a8',on=p.load.includes(s.id),m=(p.skm&&p.skm[s.id])||{},o=skmApply(Object.assign({},s,{rank:r||1,pow:s.pow?+(s.pow*skRankMul(r||1)).toFixed(2):0,heal:s.heal?+(s.heal*skRankMul(r||1)).toFixed(2):s.heal}),m),cd=Math.max(0,skBaseCd(s)-(m.a==='cd'?1:0)),ap=skApprox(p,o);
 let h='<div class="sdet" style="--ec:'+c+'"><div class="sdh">'+icoHTML(skillIcon(s,cls.style),64)+'<div><h4>'+s.n+'</h4><div>'+(s.pow?elPill(s.el||'phys'):'')+' <span class="stag">'+skType(s)+'</span>'+(o.tgt==='one'&&/tek hedef/i.test(skType(s))?'':' <span class="stag">'+({one:'Tek hedef',all:'Tüm düşmanlar',self:'Kendin',ally:'Bir dost',allies:'Tüm takım',dead:'Düşen dost'}[o.tgt]||'')+'</span>')+'</div></div></div>';
 h+='<p class="sdd">'+skDesc(skmApply(Object.assign({},s),m),r||1)+'</p><div class="snum">'+
  (o.pow?'<div><small>Güç</small><b>×'+o.pow+(o.hits>1?' ×'+o.hits+' vuruş':'')+'</b></div>':'')+(ap?'<div><small>Tahmini hasar</small><b style="color:'+c+'">~'+fmtN(ap)+'</b></div>':'')+
  '<div><small>Maliyet</small><b>'+o.cost+' '+cls.res+'</b></div><div><small>Bekleme</small><b>'+(cd?cd+' tur':'yok')+'</b></div><div><small>Kademe</small><b>'+(r?r+' / '+SKRANK:'öğrenilmedi')+'</b></div></div>';
 if(r&&p.cls!=='warrior'){const O=skmOpts(s);h+='<div class="sspec"><h5>Uzmanlaşma</h5>';
  h+='<div class="spr'+(r<3?' lk':'')+'"><span>Kademe 3</span>'+O.A.map(k=>'<button class="sopt'+(m.a===k?' on':'')+'" data-act="skm:'+s.id+':a:'+k+'"'+(r<3?' disabled':'')+'><b>'+SKM_A[k][0]+'</b><small>'+SKM_A[k][1]+'</small></button>').join('')+'</div>';
  h+='<div class="spr'+(r<5?' lk':'')+'"><span>Kademe 5</span>'+O.B.map(k=>'<button class="sopt'+(m.b===k?' on':'')+'" data-act="skm:'+s.id+':b:'+k+'"'+(r<5?' disabled':'')+'><b>'+SKM_B[k][0]+'</b><small>'+(k==='elem'?'Uygular: '+ST[ELST[s.el||'phys'][0]].n:SKM_B[k][1])+'</small></button>').join('')+'</div>';
  h+='</div>'}
 h+='<div class="sact">'+(r&&s.lv<=p.lvl?'<button class="btn '+(on?'':'gold')+'" data-act="ldo:'+s.id+'">'+(on?'Yuvadan Kaldır':'Yuvaya Yerleştir')+'</button>':'<span class="mt">'+(r?'Sv '+s.lv+' gerekli':'Yetenek Ustası\'ndan '+fmtN(skPrice(s,0))+' altına öğren (Sv '+s.lv+')')+'</span>')+'</div></div>';
 return h}

/* ---------- 3) KEŞİF: GÖKYÜZÜ KIRIKLARI & MANZARA NOKTALARI ---------- */
function exploreSpawn(){const W=G.W,zi=G.zi;G.shards=[];G.vistas=[];if(!W)return;let sd=(zi+3)*48271;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const ok=(x,y,d)=>!blockedAt(x,y,16)&&Math.hypot(x-W.camp.x,y-W.camp.y)>W.camp.r+d;
 for(let k=0,t=0;k<2&&t<2000;t++){const x=300+R()*(WZ.w-600),y=260+R()*(WZ.h-520);if(!ok(x,y,900)||G.shards.some(s=>Math.hypot(s.x-x,s.y-y)<1500))continue;G.shards.push({id:'sh'+zi+'_'+k,x,y});k++}
 const regs=W.regions.filter(r=>r.type!=='camp').sort((a,b)=>R()-.5);for(const r of regs){if(G.vistas.length>=2)break;let x=r.x,y=r.y;for(let t=0;t<30&&!ok(x,y,700);t++){x=r.x+(R()-.5)*300;y=r.y+(R()-.5)*300}if(!ok(x,y,700)||G.vistas.some(v=>Math.hypot(v.x-x,v.y-y)<1200))continue;G.vistas.push({id:'vs'+zi+'_'+G.vistas.length,x,y,rn:r.name})}}
function exploreTick(){const p=G.p;if(!p||G.scene!=='play')return;p.shards=p.shards||{};p.vistas=p.vistas||{};
 for(const s of (G.shards||[]))if(!p.shards[s.id]&&Math.hypot(p.x-s.x,p.y-s.y)<46){p.shards[s.id]=1;const n=Object.keys(p.shards).length;banner('✧ Gökyüzü Kırığı',n%3===0?'+1 Yetenek Ağacı puanı!':'Toplam '+n+' · '+(3-n%3)+' kırık daha = +1 ağaç puanı');sfx('magic-holy-1');feed('<b style="color:#9ae8ff">✧ Gökyüzü Kırığı bulundu</b> ('+n+')',1);checkAch();saveGame()}
 for(const v of (G.vistas||[]))if(!p.vistas[v.id]&&Math.hypot(p.x-v.x,p.y-v.y)<60){p.vistas[v.id]=1;const xp=Math.round(need(p.lvl)*.08);addXp(xp);fogArea(v.x,v.y,14);banner('◈ Manzara: '+(v.rn||G.Z.name),'+'+fmtN(xp)+' TP · çevre haritada açıldı');sfx('fanfare-short',.5);checkAch();saveGame()}}
function fogArea(x,y,R){const fw=Math.ceil(WZ.w/FOGC),fh=Math.ceil(WZ.h/FOGC);let f=fogGet().split('');const cx=Math.floor(x/FOGC),cy=Math.floor(y/FOGC);for(let j=cy-R;j<=cy+R;j++)for(let i=cx-R;i<=cx+R;i++){if(i<0||j<0||i>=fw||j>=fh||(i-cx)**2+(j-cy)**2>R*R)continue;f[i+j*fw]='1'}G.p.fog[G.zi]=f.join('')}
function drawShard(c,s){if(G.p.shards&&G.p.shards[s.id])return;const t=G.t,y=s.y-30+Math.sin(t*2)*5;c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(s.x,y,2,s.x,y,40);g.addColorStop(0,'rgba(150,230,255,.7)');g.addColorStop(1,'rgba(150,230,255,0)');c.fillStyle=g;c.fillRect(s.x-40,y-40,80,80);c.restore();
 c.save();c.translate(s.x,y);c.rotate(Math.sin(t)*.2);c.fillStyle='#c8f4ff';c.strokeStyle='#4ab0e0';c.lineWidth=2;c.beginPath();c.moveTo(0,-16);c.lineTo(8,0);c.lineTo(0,16);c.lineTo(-8,0);c.closePath();c.fill();c.stroke();c.restore()}
function drawVista(c,v){const done=G.p.vistas&&G.p.vistas[v.id];drawProp(c,'statue_head',v.x,v.y,.9,done?.6:null);if(!done){c.save();c.font='bold 20px "Cinzel",serif';c.textAlign='center';c.fillStyle='#ffe08a';c.shadowColor='#ffe08a';c.shadowBlur=12;c.globalAlpha=.7+Math.sin(G.t*3)*.3;c.fillText('◈',v.x,v.y-70);c.restore()}}

/* ---------- 4) BALIKÇILIK ---------- */
const FISH=[['Gölet Sazanı',0,8],['Gümüş Alabalık',0,14],['Çamur Yayını',0,10],['Benekli Turna',1,30],['Mavi Levrek',1,26],['Ay Balığı',2,90],['Hayalet Somon',2,120],['Ejder Pulu Balık',3,400],['Kraliyet Mersini',3,520],['Altın Sazan',4,2500],['Kadim Leviathan Yavrusu',4,6000]];
function fishSpawn(){G.fspots=[];const W=G.W;if(!W||!W.ponds||!['water','ice','swamp'].includes(W.T.wat))return;for(const pd of W.ponds){if(G.fspots.length>=5)break;for(let t=0;t<40;t++){const a=Math.random()*TAU,x=pd.x+Math.cos(a)*(pd.r+30),y=pd.y+Math.sin(a)*(pd.r*.7+26);if(!blockedAt(x,y,14)){G.fspots.push({x,y,px:pd.x+Math.cos(a)*(pd.r*.6),py:pd.y+Math.sin(a)*(pd.r*.45),cd:0});break}}}}
function fishRoll(){const P=profGet('fish'),zt=Math.min(4,Math.floor(G.zi/5)),w=[60,30-P.lv*.2,8+P.lv*.25+zt*2,1.5+P.lv*.08+zt,.12+P.lv*.012];const r=rollW(w.map(x=>Math.max(0,x)));const L=FISH.filter(f=>f[1]===r);return pick(L)}
function fishStart(sp){if(sp.cd>0){toast('Burada balık kalmadı, biraz bekle');return}const f=fishRoll(),rar=f[1];G.fish={sp,f,pos:0,dir:1,spd:.55+rar*.18,zone:Math.max(.08,.26-rar*.04),zc:.3+Math.random()*.4,hits:0,need:2+rar,miss:0,t0:G.t};openPanel('pFish');fishRender();fishLoop()}
function fishLoop(){const F=G.fish;if(!F||!$('pFish').classList.contains('open')){G.fish=null;return}const dt=1/60;F.pos+=F.dir*F.spd*dt;if(F.pos>1){F.pos=1;F.dir=-1}if(F.pos<0){F.pos=0;F.dir=1}if(Math.random()<.01)F.dir*=-1;
 if(F.f[1]>=2&&Math.random()<.008)F.zc=Math.min(.9,Math.max(.1,F.zc+(Math.random()-.5)*.3));
 const nd=$('fneedle'),zn=$('fzone');if(nd)nd.style.left=(F.pos*100)+'%';if(zn){zn.style.left=((F.zc-F.zone/2)*100)+'%';zn.style.width=(F.zone*100)+'%'}requestAnimationFrame(fishLoop)}
function fishRender(){const F=G.fish,B=$('fishBody');if(!F||!B)return;B.innerHTML='<p class="mt">İbre <b style="color:#7be07b">yeşil alandayken</b> çek! '+F.need+' başarılı çekiş gerekiyor, 3 kaçırmada balık kaçar.</p><div class="fbar"><div id="fzone"></div><div id="fneedle"></div></div><div class="fstat">Çekiş: <b>'+F.hits+' / '+F.need+'</b> · Kaçırma: <b class="dn">'+F.miss+' / 3</b></div><button class="btn gold big" data-act="fishpull">ÇEK!</button>'}
function fishPull(){const F=G.fish;if(!F)return;const inZ=Math.abs(F.pos-F.zc)<=F.zone/2;if(inZ){F.hits++;blip(700);F.spd*=1.08;F.zc=.12+Math.random()*.76}else{F.miss++;sfx('miss-1',.5)}
 if(F.hits>=F.need){G.fish=null;closeAll();const f=F.f,p=G.p;addMat(f[0],1);profXp('fish',3+f[1]*4,'Balıkçılık');F.sp.cd=rnd(60,120);p.fishN=(p.fishN||0)+1;if(f[1]>=4){p.fishLeg=(p.fishLeg||0)+1;banner('🐟 '+f[0]+'!','EFSANEVİ BALIK!');sfx('fanfare-short')}toast('🐟 '+f[0]+' yakaladın! ('+['Sıradan','Kaliteli','Nadir','Destansı','Efsanevi'][f[1]]+')',true);dailyAdd('gather',1);checkAch();saveGame();return}
 if(F.miss>=3){G.fish=null;closeAll();F.sp.cd=20;toast('Balık kaçtı...');return}fishRender()}
const fishPrice=n=>{const f=FISH.find(x=>x[0]===n);return f?f[2]:0};
function drawFishSpot(c,s){if(s.cd>0)return;const t=G.t;c.save();c.strokeStyle='rgba(200,240,255,.7)';c.lineWidth=1.5;for(let i=0;i<3;i++){const k=((t*.6+i/3)%1);c.globalAlpha=1-k;c.beginPath();c.ellipse(s.px,s.py,6+k*22,3+k*10,0,0,TAU);c.stroke()}c.restore();
 if(Math.hypot(G.p.x-s.x,G.p.y-s.y)<260){c.save();c.font='bold 12px "Alegreya Sans",sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#000';c.strokeText('🎣 Balık Sürüsü',s.px,s.py-20);c.fillStyle='#bfe8ff';c.fillText('🎣 Balık Sürüsü',s.px,s.py-20);c.restore()}}

/* ---------- 5) AV USTALIĞI ---------- */
const MSTEP=[10,50,150];
const mStars=k=>{const b=G.p.bes[k];const n=b?b.k:0;return MSTEP.filter(x=>n>=x).length};
function mTotal(p){let s=0;for(const k in (p.bes||{})){const n=p.bes[k].k||0;s+=MSTEP.filter(x=>n>=x).length}return s}
const mBonus=p=>Math.min(.2,mTotal(p)*.0015);
{const _r=recalc;recalc=function(p){_r(p);const b=mBonus(p);if(b>0){p.atk=Math.round(p.atk*(1+b));p.goldB=(p.goldB||0)+b*150}}}

/* ---------- 6) BİNEKLER ---------- */
const MOUNTS=[['pony','Yük Midillisi',8,1500,.25,'#c8a070'],['horse','Savaş Atı',20,12000,.45,'#a05a30'],['wolf','Gölge Kurt',40,80000,.65,'#6a6a8a'],['griffon','Altın Grifon',60,400000,.85,'#ffd060']];
const mountSpd=p=>{if(p.noRide)return 0;const m=MOUNTS.find(x=>x[0]===p.mount);return m?m[4]:0};
function mountHTML(){const p=G.p;return '<h5>Binekler</h5><p class="mt">Binek haritada yürüme hızını artırır (savaşta etkisi yok).</p><div class="shoplist">'+MOUNTS.map(m=>{const own=(p.mounts||[]).includes(m[0]),act=p.mount===m[0];return '<div class="shoprow"><div class="sn"><b style="color:'+m[5]+'">🐎 '+m[1]+'</b><small class="mt">+%'+Math.round(m[4]*100)+' hız · Sv '+m[2]+'</small></div>'+(own?'<button class="btn sm'+(act?' gold':'')+'" data-act="mount:'+m[0]+'">'+(act?'Binildi':'Bin')+'</button>':'<button class="btn sm" data-act="mountbuy:'+m[0]+'"'+(p.lvl<m[2]||p.gold<m[3]?' disabled':'')+'>'+fmtN(m[3])+' altın</button>')+'</div>'}).join('')+'</div>'}
function mountAct(k,v){const p=G.p,m=MOUNTS.find(x=>x[0]===v);if(!m)return;p.mounts=p.mounts||[];if(k==='mountbuy'){if(p.lvl<m[2]||p.gold<m[3]||p.mounts.includes(v))return;p.gold-=m[3];p.mounts.push(v);p.mount=v;sfx('fanfare-short',.5);banner('🐎 '+m[1],'Yeni binek! +%'+Math.round(m[4]*100)+' hız')}else{p.mount=p.mount===v?null:v}checkAch();refreshUI();saveGame()}

{const _sw3=spawnWorld;spawnWorld=function(){const r=_sw3.apply(this,arguments);exploreSpawn();fishSpawn();return r}}
RCP.push(['f1','Balık Yahnisi','alch',3,{'Gölet Sazanı':2},20,p=>mapBuff('def',.12,1200,'Balık Yahnisi'),'20 dk: +%12 savunma'],['f2','Ay Balığı Çorbası','alch',12,{'Ay Balığı':1,'Gümüşyaprak':1},80,p=>mapBuff('xp',.25,1200,'Ay Balığı Çorbası'),'20 dk: +%25 TP'],['f3','Ejder Balığı Ziyafeti','alch',22,{'Ejder Pulu Balık':1,'Ejder Otu':1},300,p=>mapBuff('atk',.2,1500,'Ejder Ziyafeti'),'25 dk: +%20 saldırı']);
