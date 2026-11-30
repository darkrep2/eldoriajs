/* Eldoria — Savaşçı uzmanlık ağaçları v2
   Altı yol, puanla geliştirilen aktif yetenekler ve sabit seviye gücü. */
(function(){
 if(typeof T9==='undefined'||!T9.warrior||typeof SKX==='undefined')return;

 const oldTalPts=talPts,oldTalSpent=talSpent,oldEnsure=t9Ensure,oldCan=t9Can,oldDetail=t9Detail,
       oldTalHTML=talHTML,oldTalAct=talAct,oldClassSkills=classSkills,oldHeroSkills=heroSkills,
       oldSkDesc=skDesc,oldTalRepair=typeof talRepair==='function'?talRepair:null;

 const WLV=[1,10,20,30,40,50,60,70,80,90];
 if(typeof RUNE==='object')RUNE.wr='⚡';
 if(typeof RUNE2T==='object')RUNE2T['⚡']='wr';
 if(typeof T9IC==='object'){T9IC.wr='orb_red';T9IC.phys='w_longsword';T9IC.holy='n_cross_gold_red';}
 const WREQ=[0,2,5,9,14,20,27,35,44,54];
 const WBRANCHES=[];

 function patchSkill(id,o){
  if(!SKX[id])throw new Error('Savaşçı yeteneği bulunamadı: '+id);
  Object.assign(SKX[id],o,{id,cls:'warrior'});
 }
 const SKILLS={
  w1:{n:'Kalkan Kıran',lv:1,cost:22,tgt:'one',el:'phys',pow:1,pierce:.20,st:[['defdn',.65,2]],ic:'attacks/sword-steel',d:'Rakibin kalkanına ve zırhına bütün gücünle yüklenirsin. Vuruş zırhı deler; savunma açığı oluşturursa sonraki darbelerin yolu açılır.'},
  w15:{n:'Yarma',lv:20,cost:20,tgt:'one',el:'phys',pow:1.05,st:[['bleed',.72,3]],ic:'attacks/blade-curved',d:'Tek bir derin kesik açarsın. Kanama birkaç tur sürer; hedefi sonraki saldırıların için hazırlar.'},
  w17:{n:'Omuz Darbesi',lv:40,cost:26,tgt:'one',el:'phys',pow:1.3,bonus:['defdn',1.35],st:[['stun',.28,1]],ic:'attacks/mace-spiked',d:'Ağırlığını öne verip hedefi ezer geçersin. Savunması kırılmış düşmanda çok daha etkili olur; bazen de onu sersemletir.'},
  w18:{n:'Zırh Yaran',lv:60,cost:32,tgt:'one',el:'phys',pow:1.2,pierce:.45,st:[['defdn',.7,3]],ic:'attacks/greatsword-orcish',d:'Silahını zırhın arasına sokarsın. Bu vuruş zırhın büyük bölümünü aşar ve hedefin savunmasını üç tur boyunca zayıflatabilir.'},
  w19:{n:'Son Darbe',lv:80,cost:42,tgt:'one',el:'phys',pow:1.75,exec:.3,bonus:['bleed',1.25],ic:'attacks/scimitar',d:'Rakibin açık verdiği anı beklersin. Kanayan hedefe daha sert vurur; canı kritik seviyeye düşmüş düşmanı iki kat hasarla bitirir.'},
  w27:{n:'Hükümdar Kesiği',lv:90,cost:58,tgt:'one',el:'phys',pow:2.45,pierce:.35,exec:.25,bonus:['bleed',1.3],ic:'attacks/axe-deathblade',d:'Bütün gücünü tek bir kesişe yüklersin. Zırhı deler; kanayan veya canı tükenmek üzere olan düşmanı infaz etmek için biçilmiştir.'},

  w20:{n:'Öfke Topla',lv:10,cost:0,tgt:'self',mpgain:.25,buff:[['atkup',2]],cd:3,ic:'attacks/frenzy',d:'Bir an geri çekilip öfkeni dizginlersin. Kayda değer miktarda Öfke kazanır, ardından gelen saldırın için kendini hazırlarsın.'},
  w10:{n:'Kanlı Kasırga',lv:20,cost:34,tgt:'all',el:'phys',pow:.72,hits:2,st:[['bleed',.42,3]],ic:'attacks/battleaxe',d:'Geniş bir yay çizerek iki kez savurursun. Yakındaki bütün düşmanları biçer; her vuruş kanama bırakabilir.'},
  w11:{n:'Kılıç Fırtınası',lv:40,cost:38,tgt:'one',el:'phys',pow:.55,hits:4,bonus:['bleed',1.2],ic:'attacks/sword-flaming',d:'Tek hedefin üzerine dört hızlı kesik indirirsin. Kanayan düşman bu seri saldırıdan çok daha fazla yara alır.'},
  w12:{n:'Kan Hasadı',lv:60,cost:46,tgt:'all',el:'phys',pow:.86,drain:1,st:[['bleed',.38,2]],ic:'attacks/claws-flaming',d:'Düşmanların arasına dalıp herkesi yaralarsın. Verdiğin hasarın bir kısmı canına döner; kalabalıkta ayakta kalmanı sağlar.'},
  w14:{n:'Kıyamet Darbesi',lv:80,cost:56,tgt:'one',el:'phys',pow:2.1,det:['bleed',.4],ic:'attacks/greatsword-human',d:'Hedefte biriken kanamayı tek darbede patlatırsın. Kanama ne kadar uzun sürmüşse darbe o kadar yıkıcı olur.'},
  w24:{n:'Yüz Parça',lv:90,cost:62,tgt:'one',el:'phys',pow:.43,hits:6,bonus:['bleed',1.25],ic:'attacks/scythe',d:'Aralıksız altı kesikle hedefi kıskaca alırsın. Kanayan düşmana karşı her vuruş daha tehlikeli hâle gelir.'},

  w4:{n:'Karşı Duruş',lv:10,cost:18,tgt:'self',buff:[['defup',3],['shield',2]],cd:3,ic:'attacks/heater-shield',d:'Kalkanını kaldırıp sağlam basarsın. Birkaç tur boyunca darbeleri daha iyi karşılar, gelen saldırıya hazırlanırsın.'},
  w6:{n:'Savaş Narası',lv:20,cost:24,tgt:'allies',buff:[['atkup',3]],ic:'attacks/warblade',d:'Takımına savaş meydanında duyulacak bir emir verirsin. Herkesin saldırı gücü kısa süreliğine artar.'},
  w7:{n:'Kışkırtma',lv:40,cost:22,tgt:'self',buff:[['taunt',3],['defup',3]],cd:3,ic:'attacks/rectangular-shield',d:'Düşmanların dikkatini üzerine çekersin. Kalkanını sağlam tut; takımın nefes alırken darbeleri sen karşıla.'},
  w9:{n:'Sarsıcı Darbe',lv:60,cost:32,tgt:'one',el:'phys',pow:1.35,st:[['stun',.35,1],['defdn',.4,2]],ic:'attacks/hammer-dwarven',d:'Ağır bir darbe indirerek hedefin dengesini bozarsın. Sersemletme ve savunma açığı oluşturma şansı vardır.'},
  w25:{n:'Son Kale',lv:80,cost:48,tgt:'allies',buff:[['shield',3],['defup',3],['regen',2]],cd:4,ic:'attacks/heater-shield',d:'Takımının etrafında savunma hattı kurarsın. Kalkan ve savunma kazandırır; yaraların zamanla kapanmasına yardım eder.'},
  w26:{n:'Karşı Darbe',lv:90,cost:54,tgt:'one',el:'phys',pow:1.85,pierce:.2,buff:[['defup',2]],ic:'attacks/mace-and-chain',d:'Gelen baskıyı fırsata çevirip karşılık verirsin. Darbenin ardından savunmanı da toparlarsın.'},

  pa1:{n:'Kutsal Darbe',lv:30,cost:28,tgt:'one',el:'holy',pow:1.7,st:[['blind',.35,2]],ic:'attacks/sword-holy',group:'paladin',d:'Kılıcına kutsal güç verip tek bir düşmana indirirsin. Işık hedefin görüşünü bozabilir.'},
  pa2:{n:'Işık Kalkanı',lv:40,cost:30,tgt:'allies',buff:[['shield',3]],ic:'attacks/lightbeam',group:'paladin',d:'Takım arkadaşlarını kutsal bir kalkanla sararsın. En zor saldırı dalgasını karşılamak için sakla.'},
  pa3:{n:'Şifalı Dokunuş',lv:50,cost:28,tgt:'ally',heal:1.0,cure:1,ic:'attacks/druidstaff',group:'paladin',d:'Bir dostunun yaralarını sarar ve üzerindeki kötü etkileri temizlersin.'},
  pa4:{n:'Yargı',lv:60,cost:38,tgt:'all',el:'holy',pow:1.25,st:[['stun',.22,1]],ic:'attacks/hammer-dwarven-runic',group:'paladin',d:'Kutsal bir darbe dalgası bütün düşmanların üzerine iner. Vuruşların sersemletme şansı da vardır.'},
  pa5:{n:'Kutsal Zırh',lv:80,cost:36,tgt:'self',buff:[['defup',4],['shield',3],['regen',3]],cd:4,ic:'attacks/rectangular-shield',group:'paladin',d:'Kutsal güçle kendini korumaya alırsın. Savunman yükselir, kalkan kazanır ve yaraların toparlanır.'},
  pa6:{n:'Meleklerin Gazabı',lv:90,cost:58,tgt:'all',el:'holy',pow:2.2,bonus:['stun',1.4],ic:'attacks/lightbeam',group:'paladin',d:'Meydanı kutsal ışıkla yararsın. Sersemlemiş düşmanlar bu hükümden kaçamaz.'},

  be1:{n:'Kanlı Yarma',lv:30,cost:28,tgt:'one',el:'phys',pow:1.5,st:[['bleed',.68,3]],ic:'attacks/axe-deathblade',group:'berserker',d:'Bütün gücünle tek hedefe saldırıp derin bir yara açarsın. Kanama, öfkeni diri tutar.'},
  be2:{n:'Öfke Patlaması',lv:40,cost:22,tgt:'self',buff:[['atkup',4],['haste',3]],cd:4,ic:'attacks/frenzy',group:'berserker',d:'Acıyı bastırıp saldırıya geçersin. Birkaç tur boyunca hem daha sert hem daha hızlı vurursun.'},
  be3:{n:'Kemik Kıran',lv:50,cost:34,tgt:'one',el:'phys',pow:.82,hits:3,st:[['stun',.22,1]],ic:'attacks/hammer',group:'berserker',d:'Üç ağır darbeyi arka arkaya indirirsin. Son vuruş hedefi sersemletebilir.'},
  be4:{n:'Kızıl Girdap',lv:60,cost:44,tgt:'all',el:'phys',pow:1.05,hits:2,drain:1,st:[['bleed',.4,3]],ic:'attacks/warblade-red',group:'berserker',d:'Düşmanların arasına girip iki kez savurursun. Verdiğin hasarın bir kısmını canına çevirirsin.'},
  be5:{n:'Acı Yok',lv:80,cost:30,tgt:'self',buff:[['regen',4],['defup',2]],cure:1,cd:4,ic:'attacks/claws',group:'berserker',d:'Acıyı ve tereddüdü geride bırakırsın. Kötü etkileri siler, kısa süreliğine toparlanmanı sağlar.'},
  be6:{n:'Katliam',lv:90,cost:60,tgt:'all',el:'phys',pow:.86,hits:3,rand:1,st:[['bleed',.55,3]],ic:'attacks/battleaxe',group:'berserker',d:'Üç dalga hâlinde rastgele düşmanlara saldırırsın. Kalabalık savaşlarda ortalığı kana bularsın.'},
  aw_paladin0:{n:'Işığın Kılıcı',lv:72,cost:55,tgt:'one',el:'holy',pow:3.2,ic:'attacks/sword-holy',group:'paladin_awk',d:'Uyanışınla kılıcını saf ışığa dönüştürür, tek hedefe ağır bir kutsal darbe indirirsin.'},
  aw_paladin1:{n:'Kutsal Kale',lv:88,cost:58,tgt:'allies',buff:[['shield',4],['defup',4],['regen',4]],ic:'attacks/heater-shield',group:'paladin_awk',d:'Uyanmış gücünle takımının çevresinde kutsal bir kale kurarsın.'},
  aw_berserker0:{n:'Kızıl Fırtına',lv:72,cost:62,tgt:'all',el:'phys',pow:1.15,hits:5,rand:1,drain:1,ic:'attacks/warblade-red',group:'berserker_awk',d:'Öfken zincirlerinden kurtulur. Beş dalgalı saldırın düşmanlar arasında savrulur; verdiğin hasar seni ayakta tutar.'},
  aw_berserker1:{n:'Ölümsüz Öfke',lv:88,cost:58,tgt:'self',buff:[['atkup',5],['regen',4],['haste',4]],cure:1,ic:'attacks/frenzy',group:'berserker_awk',d:'Acıyı ve korkuyu tamamen susturursun. Saldırın, hızın ve yenilenmen büyük ölçüde artar.'}
 };
 for(const id in SKILLS)patchSkill(id,SKILLS[id]);
 if(SK.warrior)SK.warrior.sort((a,b)=>a.lv-b.lv);

 /* Eski Warrior yetenekleri artık ağaç dışında öğrenilemez. */
 for(const id of Object.keys(SKX)){
  const s=SKX[id];
  if(s&&s.cls==='warrior'&&/^w\d+$/.test(id)&&!SKILLS[id])s.group='legacy';
 }
 for(const id of Object.keys(CTALN))if(CTALN[id]&&CTALN[id].cls==='warrior')delete CTALN[id];

 function addActive(B,id,tier,level){
  const s=SKX[id],lv=level||WLV[tier],awk=!!(B.sub&&s.group===B.sub+'_awk');
  const N={id:'wt_'+B.k+'_a'+B.nodes.filter(x=>x.kind==='act').length,kind:'act',act:id,n:s.n,lv,max:5,tier,req:WREQ[tier],b:B.k,cls:'warrior',pos:tier,d:s.d,awk};
  s.lv=lv;s._b9=B.k;s.cls='warrior';N.big=tier>=8||awk;B.nodes.push(N);CTALN[N.id]=N;
 }
 function addPassive(B,tier,tpl,name,desc,mul){
  const N=t9Pas('warrior',B.k,B.nodes.filter(x=>x.kind==='pas').length,[tpl,name],WLV[tier],3,mul||1.5);
  N.id='wt_'+B.k+'_p'+B.nodes.filter(x=>x.kind==='pas').length;N.n=name;N.d=desc;N.tier=tier;N.req=WREQ[tier];N.b=B.k;N.cls='warrior';N.pos=tier;
  B.nodes.push(N);CTALN[N.id]=N;
 }
 function makeBranch(k,n,c,d,sub,actives,passives){
  const B={k,n,c,d,nodes:[],tiers:Array.from({length:10},(_,i)=>i)};
  if(sub)B.sub=sub;
  for(const a of actives)addActive(B,a[0],a[1],a[2]);
  for(const p of passives)addPassive(B,p[0],p[1],p[2],p[3],p[4]);
  if(sub)for(const N of B.nodes)N.sub=sub;
  B.nodes.sort((a,b)=>a.tier-b.tier||(a.kind==='act'?0:1)-(b.kind==='act'?0:1)||a.lv-b.lv);
  return B;
 }

 const arm=makeBranch('arm','Silah Ustalığı','#ff8b65','Zırhı aç, kanama bırak, fırsat doğduğunda işi tek darbede bitir.',null,
  [['w1',0],['w15',2],['w17',4],['w18',6],['w19',8],['w27',9]],
  [[0,'pi','Zırh Yarıcı','Her puan saldırılarının hedef savunmasını daha fazla aşmasını sağlar.',1.5],
   [1,'a','Ağır El','Silah darbelerin giderek daha sert vurur.',1.5],
   [2,'cd','Keskin Kenar','Kritik vuruşların daha ağır hasar bırakır.',1.5],
   [3,'dt','Derin Yaralar','Kanama ve diğer zamanla hasar etkilerin güçlenir.',1.5],
   [4,'ex','Cellat İçgüdüsü','Canı azalan düşmanlara karşı daha ölümcül olursun.',1.5],
   [5,'cr','Savaş Sezgisi','Kritik vuruş ihtimalin artar.',1.5],
   [6,'phys','Çelik Disiplini','Fiziksel saldırıların daha fazla hasar verir.',1.5],
   [7,'bo','Dev Avcısı','Elit ve boss düşmanlara daha fazla hasar verirsin.',1.5],
   [8,'li','Kan Bağı','Verdiğin hasarın küçük bir kısmı canına döner.',1.5],
   [9,'fi','İlk Hamle','Savaşın ilk saldırısında daha sert vurursun.',1.5]]);
 const fury=makeBranch('fury','Kızıl Hiddet','#e76b48','Öfkeni zincirleme saldırılara yatır. Kanama, çoklu vuruş ve kendini güçlendiren hamlelerle savaş uzadıkça tehlikeli ol.',null,
  [['w20',1],['w10',2],['w11',4],['w12',6],['w14',8],['w24',9]],
  [[0,'wr','Öfke Akışı','Saldırı ve savunmadan daha fazla Öfke kazanırsın.',1.5],
   [1,'lo','Köşeye Sıkışmış','Canın azaldığında saldırı gücün yükselir.',1.5],
   [2,'cr','Kana Susamış Göz','Kritik vuruş ihtimalin artar.',1.5],
   [3,'dt','Kanlı Hırs','Kanama ve zamanla hasar etkilerin güçlenir.',1.5],
   [4,'li','Kana Doymayan','Verdiğin hasarın bir kısmı canına döner.',1.5],
   [5,'a','Yırtıcı Güç','Genel saldırı gücün artar.',1.5],
   [6,'cd','Katliam Ustalığı','Kritik vuruşların daha ağır hasar verir.',1.5],
   [7,'ki','Zafer Sarhoşluğu','Bir düşmanı öldürdüğünde daha fazla can yenilersin.',1.5],
   [8,'st','Acıdan Beslenme','Durum etkilerini uygulama şansın yükselir.',1.5],
   [9,'sp','Savaş Çılgını','Hızın artar; sıranı daha erken alırsın.',1.5]]);
 const prot=makeBranch('prot','Muhafız','#80b9df','Düşmanın hedefini üzerine çek, takımını koru ve savunmayı karşı saldırıya dönüştür.',null,
  [['w4',1],['w6',2],['w7',4],['w9',6],['w25',8],['w26',9]],
  [[0,'hp','Kalın Deri','Azami canın yükselir.',1.5],
   [1,'df','Demir Duruş','Savunman artar; gelen darbeler daha az can yakar.',1.5],
   [2,'th','Diken Zırh','Sana vuran düşmanlar aldıkları hasarın bir kısmını geri alır.',1.5],
   [3,'ct','Karşılık','Sana saldıran düşmana karşılık verme ihtimalin yükselir.',1.5],
   [4,'rg','Yaralara Alışkın','Her tur az miktarda can yenilersin.',1.5],
   [5,'ev','Kalkan Refleksi','Gelen saldırılardan sıyrılma ihtimalin artar.',1.5],
   [6,'hp','Dağ Gibi','Azami canını bir kez daha yükseltir.',1.5],
   [7,'df','Kale Duvarı','Savunmanı daha da sağlamlaştırırsın.',1.5],
   [8,'lo','Son Direniş','Canın kritik seviyedeyken daha sert karşılık verirsin.',1.5],
   [9,'po','Saha Tecrübesi','İksirlerden daha fazla verim alırsın.',1.5]]);
 const gen=makeBranch('gen','Kadim Yol','#d6bd86','Her savaş tarzına uyum sağlayan temel eğitimler. Buraya ayırdığın puanlar saldırı, dayanıklılık ve kaynak yönetimini dengeler.',null,[],
  [[0,'hp','Gezgin Bedeni','Azami canın artar.',1.3],
   [1,'df','Sağlam Duruş','Savunman artar.',1.3],
   [2,'ev','Çevik Sezgi','Kaçınma ihtimalin yükselir.',1.3],
   [3,'rg','Nefesini Topla','Her tur az miktarda can yenilersin.',1.3],
   [4,'wr','Öfke Eğitimi','Savaşta daha hızlı Öfke biriktirirsin.',1.3],
   [5,'po','İksir Bilgisi','İksirlerin daha etkili olur.',1.3],
   [6,'sp','Yol Adımı','Hızın artar.',1.3],
   [7,'li','Kan Bağı','Verdiğin hasarın küçük bir kısmı canına döner.',1.3],
   [8,'ct','Uyanık Nöbet','Karşı saldırı ihtimalin yükselir.',1.3],
   [9,'ki','Avcı Sezgisi','Düşman düşürdüğünde can yenilersin.',1.3]]);
 const pal=makeBranch('paladin','Paladin','#e8cf82','Kutsal güçle takımını ayakta tut. Kalkan, şifa ve ışık darbeleriyle hem koruyucu hem de yargıç ol.', 'paladin',
  [['pa1',3],['pa2',4],['pa3',5],['pa4',6],['aw_paladin0',7,72],['pa5',8],['aw_paladin1',8,88],['pa6',9]],
  [[3,'holy','Işığın Rehberi','Kutsal saldırıların güçlenir.',1.4],
   [4,'hp','Kutsanmış Beden','Azami canın artar.',1.4],
   [5,'df','Kutsal Zırh','Savunman artar.',1.4],
   [6,'he','Şifacı Eli','Yaptığın iyileştirmeler güçlenir.',1.4],
   [7,'rg','Sükûnet','Her tur can yenilersin.',1.4],
   [8,'ct','Koruyucu Refleks','Karşı saldırı ihtimalin yükselir.',1.4]]);
 const bers=makeBranch('berserker','Berserker','#cf5960','Canını riske at, karşılığında yıkıcı güç kazan. Kan emen darbeler ve uzun saldırı zincirleri bu yolun temelidir.', 'berserker',
  [['be1',3],['be2',4],['be3',5],['be4',6],['aw_berserker0',7,72],['be5',8],['aw_berserker1',8,88],['be6',9]],
  [[3,'a','Kana Bulanmış Güç','Saldırı gücün artar.',1.5],
   [4,'wr','Öfke Taşkını','Daha hızlı Öfke kazanırsın.',1.5],
   [5,'lo','Ölümle Dans','Canın azaldıkça saldırı gücün yükselir.',1.5],
   [6,'dt','Açık Yara','Kanama ve zamanla hasar etkilerin güçlenir.',1.5],
   [7,'li','Kanla Beslen','Verdiğin hasarın bir kısmı canına döner.',1.5],
   [8,'cr','Kana Susamışlık','Kritik vuruş ihtimalin artar.',1.5]]);
 WBRANCHES.push(arm,fury,prot,gen,pal,bers);
 T9.warrior=WBRANCHES;

 /* Altı yeni ağacın düğümlerini kayıt sistemine tanıt. */
 for(const id of Object.keys(CTALN))if(CTALN[id]&&CTALN[id].cls==='warrior')delete CTALN[id];
 for(const B of WBRANCHES)for(const N of B.nodes)CTALN[N.id]=N;

 /* Savaşçı: seviye başına iki puan. Diğer sınıflar eski kurallarında kalır. */
 talPts=function(p){
  if(p&&p.cls==='warrior')return Math.max(0,(p.lvl-1)*2)+(p.talB||0);
  return oldTalPts(p);
 };
 talSpent=function(p,b){
  if(!p||p.cls!=='warrior')return oldTalSpent(p,b);
  let total=0;
  for(const id in p.tal||[]){const N=CTALN[id];if(!N||N.cls!=='warrior'||t9Free(p,id))continue;if(!b||N.b===b)total+=p.tal[id]}
  return total;
 };

 /* Kayıtta hem dağılımı hem ücretsiz başlangıç kademesini sakla. */
 if(Array.isArray(SAVEF)&&!SAVEF.includes('talFree'))SAVEF.push('talFree');
 function starterNode(){return arm.nodes.find(n=>n.act==='w1')}
 t9Ensure=function(p){
  if(!p||p.cls!=='warrior')return oldEnsure(p);
  p.tal=p.tal||{};
  if(p.tal.__wTalentVersion!==2){
   p.tal={__wTalentVersion:2};p.talFree={};p.sk={w1:1};p.load=['w1'];
   const keep={};for(const id in p.ps||{})if(!PSX[id]||PSX[id].cls!=='warrior')keep[id]=p.ps[id];p.ps=keep;
   p.psl=(p.psl||[]).filter(id=>!PSX[id]||PSX[id].cls!=='warrior');
   const S=starterNode();p.tal[S.id]=1;p.talFree[S.id]=1;
  }else{
   p.talFree=p.talFree||{};p.sk=p.sk||{};p.load=p.load||[];
   const S=starterNode();if(!p.tal[S.id])p.tal[S.id]=1;p.talFree[S.id]=1;
  }
  for(const B of WBRANCHES)for(const N of B.nodes)if(N.act){
   const rank=Math.max(0,Math.min(N.max,Math.floor(p.tal[N.id]||0)));
   if(rank)p.sk[N.act]=rank;else delete p.sk[N.act];
  }
 };
 talMigrate=function(p){t9Ensure(p)};
 if(oldTalRepair)talRepair=function(p){if(p&&p.cls==='warrior')return;return oldTalRepair(p)};

 function nodeState(p,N){
  const r=(p.tal||{})[N.id]||0;
  if(r>=N.max)return 'max';
  if(N.sub&&p.sub!==N.sub)return 'sub';
  if(N.awk&&!p.awk)return 'awk';
  if(p.lvl<N.lv)return 'lv';
  if(talSpent(p,N.b)<N.req)return 'req';
  if(talPts(p)-talSpent(p)<=0)return 'pt';
  return 'ok';
 }
 t9Can=function(p,N){if(p&&p.cls==='warrior')return nodeState(p,N);return oldCan(p,N)};

 function effectName(k){
  const names={bleed:'Kanama',defdn:'Savunma Kırığı',stun:'Sersemletme',atkdn:'Saldırı Zayıflığı',burn:'Yanma',poison:'Zehir',blind:'Körlük',slow:'Yavaşlatma',freeze:'Donma',taunt:'Kışkırtma',shield:'Kalkan',defup:'Savunma Artışı',atkup:'Saldırı Artışı',regen:'Yenilenme',haste:'Hız',evade:'Kaçınma',critup:'Kritik Gücü'};
  return ST[k]&&ST[k].n||names[k]||k;
 }
 function warriorDescription(s,r){
  r=Math.max(1,r||1);const mul=skRankMul(r),a=[];
  const target={one:'Tek hedef',all:'Tüm düşmanlar',self:'Kendin',ally:'Tek dost',allies:'Tüm takım',dead:'Düşen dost'};
  if(s.pow)a.push('Güç ×'+(s.pow*mul).toFixed(2)+(s.hits>1?' · '+s.hits+' vuruş':''));
  if(s.heal)a.push('İyileştirme ×'+(s.heal*mul).toFixed(2));
  if(target[s.tgt])a.push(target[s.tgt]);
  a.push(s.el&&s.pow?(s.el==='phys'?'Fiziksel':EL[s.el]?EL[s.el].n:s.el):'');
  a.push('Öfke '+s.cost);
  if(s.pierce)a.push('Bu vuruş hedef savunmasının %'+Math.round(s.pierce*100)+'’sini yok sayar');
  if(s.st)for(const x of s.st){
   const chance=Math.min(1,x[1]*(1+(r-1)*.05)),key=x[0];
   const duration=x[2]+(r>=5?1:0);
   if(key==='defdn')a.push('%'+Math.round(chance*100)+' ihtimalle hedefin savunmasını %35 düşürür · '+duration+' tur');
   else if(key==='atkdn')a.push('%'+Math.round(chance*100)+' ihtimalle hedefin saldırısını %30 düşürür · '+duration+' tur');
   else a.push('%'+Math.round(chance*100)+' ihtimalle '+effectName(key)+' · '+duration+' tur');
  }
  if(s.buff)for(const b of s.buff){const dur=b[1]+Math.floor((r-1)/2);a.push(effectName(b[0])+' · '+dur+' tur');}
  if(s.bonus)a.push(effectName(s.bonus[0])+' etkisindeki hedefe ×'+s.bonus[1]+' hasar');
  if(s.exec)a.push('Canı %'+Math.round(s.exec*100)+' altındaki hedefe ×2 hasar');
  if(s.det)a.push('Kanamayı tüketir; kalan her tur için hasarı +%'+Math.round(s.det[1]*100) +' artırır');
  if(s.drain)a.push('Verdiğin hasarın %40’ı kadar can kazanırsın');
  if(s.mpgain)a.push('+'+Math.round(s.mpgain*100)+' Öfke');
  if(s.cure)a.push('Üzerindeki kötü etkileri temizler');
  return a.filter(Boolean).join(' · ');
 }
 skDesc=function(s,r){if(s&&s.cls==='warrior')return warriorDescription(s,r);return oldSkDesc.apply(this,arguments)};

 /* Rank artık yalnızca talent düğümüne verilen puanla yükselir. */
 heroSkills=function(p){
  const L=oldHeroSkills(p);
  if(!p||p.cls!=='warrior')return L;
  const unlocked=new Set(classSkills(p).map(s=>s.id));
  return L.filter(o=>unlocked.has(o.id)).map(o=>{
   const rank=Math.max(1,p.sk[o.id]||1);
   if(o.st)o.st=o.st.map(x=>[x[0],Math.min(1,x[1]*(1+(rank-1)*.05)),x[2]+(rank>=5?1:0)]);
   if(o.buff)o.buff=o.buff.map(x=>[x[0],x[1]+Math.floor((rank-1)/2)]);
   return o;
  });
 };
 classSkills=function(p){
  if(!p||p.cls!=='warrior')return oldClassSkills(p);
  t9Ensure(p);
  const L=[];
  for(const B of WBRANCHES){if(B.sub&&p.sub!==B.sub)continue;for(const N of B.nodes)if(N.act&&(p.tal[N.id]||0)>0&&(!N.awk||p.awk))L.push(SKX[N.act])}
  return [...new Map(L.map(s=>[s.id,s])).values()].sort((a,b)=>a.lv-b.lv);
 };

 function passiveEffectText(N,rank){
  const labels={atkP:['Saldırı',1],crit:['Kritik şansı',2],critd:['Kritik hasarı',2],first:['İlk hamle hasarı',1],pierce:['Zırh delme',1],exP:['İnfaz eşiği',1],life:['Can çalma',2],boss:['Boss hasarı',1],hpP:['Azami can',1],defP:['Savunma',1],eva:['Kaçınma',2],thorns:['Hasar yansıtma',1],ctr:['Karşı saldırı',1],regen:['Tur başına can yenileme',1],pot:['İksir etkisi',1],low:['Düşük candayken hasar',1],rageP:['Öfke kazanımı',1],heal:['İyileştirme gücü',1],stCh:['Durum etkisi şansı',1],dot:['Kanama/yanma/zehir hasarı',1],spd:['Hız',3],kill:['Öldürünce can yenileme',1],mpP:['Azami kaynak',1],mpT:['Tur başına kaynak yenileme',1],el_phys:['Fiziksel hasar',1],el_holy:['Kutsal hasar',1]};
  const frac=new Set(['atkP','first','pierce','exP','boss','hpP','defP','thorns','ctr','regen','pot','low','rageP','heal','stCh','dot','kill','mpP','mpT','el_phys','el_holy']);
  const out=[];for(const k in N.fx||{}){
   const v=N.fx[k],L=labels[k];if(!L)continue;
   const per=frac.has(k)?v*100:v,total=per*(rank||0),unit=k==='spd'?'':'%';
   out.push(L[0]+' +'+per.toFixed(2).replace(/\.?0+$/,'')+unit+'/kademe'+((rank||0)?' · şu an +'+total.toFixed(2).replace(/\.?0+$/,'')+unit:''));
  }
  return out.join(' · ');
 }
 function warriorDetail(p,N,B){
  const r=(p.tal||{})[N.id]||0,st=nodeState(p,N),s=N.act&&SKX[N.act];
  let h='<div class="t9d" style="--tc:'+B.c+'"><div class="t9dh"><div class="t9di '+N.kind+'">'+t9Ico(N,56)+'</div><div><small>'+(s?'Aktif Yetenek':'Pasif')+(N.awk?' · Uyanış':'')+'</small><h4>'+N.n+'</h4><span class="mt">'+B.n+' · Seviye '+N.lv+'</span></div></div>';
  if(s){
   h+='<p>'+s.d+'</p><div class="t9st">'+warriorDescription(s,Math.max(1,r||1))+'</div>';
   h+='<p class="mt">Bu yetenek karakter seviyenle güçlenmez. Her yetenek puanı bir kademe kazandırır: hasar ve iyileştirme %12 artar, durum etkisi uygulama şansı da her kademede mevcut değerine göre %5 artar. Güçlendirmelerin süresi de her iki kademede 1 tur uzar.</p>';
   if(r<N.max)h+='<div class="t9next"><small>'+(r?'Sonraki kademe · K'+(r+1):'Açılınca · K1')+'</small><p>'+warriorDescription(s,Math.max(1,r+1))+'</p></div>';
  }else h+='<p>'+N.d+'</p><div class="t9st">'+passiveEffectText(N,r)+'</div><p class="mt">Bu bonus yalnızca buraya verdiğin puanlarla artar; karakter seviyen tek başına yükseltmez.</p>';
  h+='<div class="t9rk">'+(N.max>1?Array.from({length:N.max},(_,i)=>'<i class="'+(i<r?'on':'')+'"></i>').join(''):'')+'<b>'+r+' / '+N.max+'</b></div>';
  const why={max:'Bu düğümün tüm kademelerini açtın.',lv:'Seviye '+N.lv+' gerekli.',awk:'Uyanış sınavını geçince bu yeteneği geliştirebilirsin.',req:'Bu dalda '+N.req+' puan harcamalısın (şu an '+talSpent(p,B.k)+').',pt:'Boş yetenek puanın kalmadı.',sub:'Bu yol için önce '+(B.sub==='paladin'?'Paladin':'Berserker')+' uzmanlığını seçmelisin.'};
  h+='<div class="t9act">'+(st==='ok'?'<button class="btn gold" data-act="tal:'+N.id+'">'+(r?'Geliştir':'Aç')+' · 1 puan</button>':'<span class="'+(st==='max'?'ok':'mt')+'">'+(why[st]||'Bu düğüm henüz açılamıyor.')+'</span>');
  if(s&&r)h+='<button class="btn sm ghost" data-act="ldo:'+s.id+'">'+(p.load.includes(s.id)?'Yuvadan çıkar':'Yuvaya koy')+'</button>';
  h+='</div></div>';return h;
 }
 t9Detail=function(p,N,B){if(p&&p.cls==='warrior')return warriorDetail(p,N,B);return oldDetail(p,N,B)};

 function warriorTalHTML(){
  const p=G.p;t9Ensure(p);
  const free=talPts(p)-talSpent(p);
  let bk=G.t9b;if(!WBRANCHES.some(b=>b.k===bk&&(!b.sub||!p.sub||b.sub===p.sub)))bk='arm';
  let B=WBRANCHES.find(b=>b.k===bk);G.t9b=bk;
  let h='<div class="t9"><div class="t9top"><div class="t9pt"><b>'+free+'</b><span>boş yetenek puanı</span></div><div class="t9tx mt">Her seviye <b>2 yetenek puanı</b> kazandırır. Aktif yeteneklerin kademesi yalnızca buraya verdiğin puanlarla yükselir; karakter seviyesi tek başına yetenek gücünü artırmaz.</div>';
  const rc=typeof brResetCost==='function'?brResetCost(p,bk):0;
  h+='<button class="btn sm ghost" data-act="talrb:'+bk+'"'+(rc?'':' disabled')+'>'+(B.n)+' dalını sıfırla · '+fmtN(rc)+' altın</button></div>';
  h+='<div class="t9tabs">';
  for(const b of WBRANCHES){
   if(b.sub&&p.sub&&p.sub!==b.sub)continue;
   const sp=talSpent(p,b.k),tot=b.nodes.reduce((a,n)=>a+n.max,0),open=!b.sub||p.sub===b.sub;
   const av=open&&free>0&&b.nodes.some(n=>nodeState(p,n)==='ok');
   h+='<button class="t9tab'+(b.k===bk?' on':'')+(open?'':' lk')+'" style="--tc:'+b.c+'" data-act="t9b:'+b.k+'"><b>'+b.n+'</b><small>'+(b.sub&&!p.sub?'Uzmanlık · Seviye 30':sp+' puan')+'</small><i style="width:'+Math.round(sp/tot*100)+'%"></i>'+(av?'<em></em>':'')+'</button>';
  }
  h+='</div><div class="t9main"><div class="t9tree" style="--tc:'+B.c+'"><p class="t9bd">'+B.d+'</p>';
  if(B.sub&&!p.sub)h+='<div class="t9cq">'+classQuestHTML()+'</div>';
  const sp=talSpent(p,B.k);let sel=CTALN[G.t9n];if(!sel||sel.b!==B.k)sel=B.nodes.find(n=>nodeState(p,n)==='ok')||B.nodes[0];G.t9n=sel.id;
  for(const tier of B.tiers){
   const ns=B.nodes.filter(n=>n.tier===tier);if(!ns.length)continue;
   const lv=Math.min(...ns.map(n=>n.lv)),req=Math.min(...ns.map(n=>n.req)),reached=sp>=req&&p.lvl>=lv;
   h+='<div class="t9row'+(reached?' rc':'')+'"><div class="t9lv"><b>Sv '+lv+'</b><small>'+req+' puan</small></div><div class="t9ns">';
   for(const n of ns){
    const r=p.tal[n.id]||0,st=nodeState(p,n);
    h+='<button class="t9n '+n.kind+(n.big?' big':'')+(r?' on':'')+(st==='ok'?' can':'')+(st!=='ok'&&!r?' lk':'')+(n.id===sel.id?' sel':'')+'" data-act="t9n:'+n.id+'"'+(n.act?' data-skt="'+n.act+'"':' data-tx="'+txa(n.n+' — '+n.d+(n.kind==='pas'?' · '+passiveEffectText(n,p.tal[n.id]||0):''))+'"')+'><span class="t9g">'+t9Ico(n,n.big?44:36)+'</span>'+(n.max>1?'<i>'+r+'/'+n.max+'</i>':'')+'<small>'+n.n+'</small></button>';
   }
   h+='</div></div>';
  }
  h+='</div><div class="t9side">'+warriorDetail(p,sel,B)+'<div class="t9sum"><h5>Dağılımın</h5>'+WBRANCHES.filter(b=>talSpent(p,b.k)).map(b=>'<div><span style="color:'+b.c+'">'+b.n+'</span><b>'+talSpent(p,b.k)+'</b></div>').join('')+'<p class="mt">Toplam '+talPts(p)+' puan · '+(talPts(p)-free)+' harcandı</p><p class="mt">Aktif yetenekler en fazla K5 olur. Her kademeyi kendin satın alırsın.</p></div></div></div></div>';
  return h;
 }
 talHTML=function(){if(G.p&&G.p.cls==='warrior')return warriorTalHTML();return oldTalHTML.apply(this,arguments)};

 talAct=function(k,v){
  const p=G.p;if(!p||p.cls!=='warrior')return oldTalAct.apply(this,arguments);
  t9Ensure(p);
  if(k==='tal'){
   const N=CTALN[v];if(!N||N.cls!=='warrior'||nodeState(p,N)!=='ok'){toast('Bu düğüm henüz açılamaz');return}
   const before=p.tal[v]||0;p.tal[v]=before+1;
   if(N.act){
    p.sk[N.act]=p.tal[v];
    if(!before&&!p.load.includes(N.act)){
     if(p.load.length<loadSlots(p))p.load.push(N.act);
     else toast('Yetenek açıldı. Savaşa götürmek için bir yuvaya yerleştir.');
    }
   }
   G.t9n=v;blip(640);banner(N.act?(before?'Yetenek güçlendi':'Yeni yetenek açıldı'):(before?'Pasif güçlendi':'Yeni pasif kazanıldı'),N.n);
  }else if(k==='talreset'){
   const c=talResetCost();if(p.gold<c){toast('Yeterli altının yok');return}p.gold-=c;
   for(const B of WBRANCHES)for(const N of B.nodes){
    if(t9Free(p,N.id))continue;
    if(N.act){delete p.sk[N.act];p.load=p.load.filter(x=>x!==N.act)}
    delete p.tal[N.id];
   }
   toast('Yetenek puanların geri verildi. Kalkan Kıran başlangıç tekniği olarak kaldı.');
  }
  recalc(p);refreshUI();saveGame();
 };

 /* Kayıt yüklenince eski otomatik kademeleri sil; yeni sistemde rank = harcanan puan. */
 if(G.p&&G.p.cls==='warrior')t9Ensure(G.p);
})();
