/* Eldoria — Savaşçı uzmanlık ağaçları v2
   Altı yol, puanla geliştirilen aktif yetenekler ve sabit seviye gücü. */
(function(){
 if(typeof T9==='undefined'||!T9.warrior||typeof SKX==='undefined')return;

 const oldTalPts=talPts,oldTalSpent=talSpent,oldEnsure=t9Ensure,oldCan=t9Can,oldDetail=t9Detail,
       oldTalHTML=talHTML,oldTalAct=talAct,oldClassSkills=classSkills,oldHeroSkills=heroSkills,
       oldSkDesc=skDesc,oldSkillIcon=skillIcon,oldT9Ico=t9Ico,oldTalRepair=typeof talRepair==='function'?talRepair:null;

 const WLV=[1,5,10,15,20,25,30,40,55,70];
 const WACTIVE_MAX=5;
 if(typeof RUNE==='object')RUNE.wr='⚡';
 if(typeof RUNE2T==='object')RUNE2T['⚡']='wr';
 if(typeof T9IC==='object'){T9IC.wr='orb_red';T9IC.phys='w_longsword';T9IC.holy='n_cross_gold_red';}
 const WREQ=[0,1,2,3,5,7,9,12,16,20];
 const WBRANCHES=[];

 function patchSkill(id,o){
  if(!SKX[id])throw new Error('Savaşçı yeteneği bulunamadı: '+id);
  Object.assign(SKX[id],o,{id,cls:'warrior'});
 }
 const SKILLS={
  w1:{n:'Kalkan Kıran',lv:1,cost:22,tgt:'one',el:'phys',pow:1,pierce:.20,st:[['defdn',.65,2]],ic:'attacks/sword-steel',d:'Rakibin savunmasındaki zayıf noktayı bulup bütün ağırlığınla saldırırsın.'},
  w2:{n:'Kalkan Darbesi',lv:1,cost:16,tgt:'one',el:'phys',pow:1.05,st:[['stun',.4,1]],d:'Kalkanınla hedefe sertçe vurur, kısa süreli sersemletme şansı yakalarsın.'},
  w15:{n:'Yarma',lv:20,cost:20,tgt:'one',el:'phys',pow:1.05,st:[['bleed',.72,3]],ic:'attacks/blade-curved',d:'Keskin bir hamleyle rakibin gardını aşarsın.'},
  w17:{n:'Omuz Darbesi',lv:40,cost:26,tgt:'one',el:'phys',pow:1.3,bonus:['defdn',1.35],st:[['stun',.28,1]],ic:'attacks/mace-spiked',d:'Omzunu rakibine gömerek onu sendeletirsin.'},
  w18:{n:'Zırh Yaran',lv:60,cost:32,tgt:'one',el:'phys',pow:1.2,pierce:.45,st:[['defdn',.7,3]],ic:'attacks/greatsword-orcish',d:'Silahını zırhın arasındaki boşluğa saplarsın.'},
  w19:{n:'Son Darbe',lv:80,cost:42,tgt:'one',el:'phys',pow:1.75,exec:.3,bonus:['bleed',1.25],ic:'attacks/scimitar',d:'Rakibin son bir açık verdiğinde tereddüt etmeden bitirirsin.'},
  w27:{n:'Hükümdar Kesiği',lv:90,cost:58,tgt:'one',el:'phys',pow:2.45,pierce:.35,exec:.25,bonus:['bleed',1.3],ic:'attacks/axe-deathblade',d:'Bütün gücünü tek bir kusursuz darbede toplarsın.'},

  w20:{n:'Öfke Topla',lv:1,cost:0,tgt:'self',mpgain:.25,buff:[['atkup',2]],cd:3,ic:'attacks/frenzy',d:'Bir anlığına nefeslenir, öfkeni yeniden savaşa yöneltirsin.'},
  w10:{n:'Kanlı Kasırga',lv:20,cost:34,tgt:'all',el:'phys',pow:.72,hits:2,st:[['bleed',.42,3]],ic:'attacks/battleaxe',d:'Silahını çevrende savurup yakındaki herkesi biçersin.'},
  w11:{n:'Kılıç Fırtınası',lv:40,cost:38,tgt:'one',el:'phys',pow:.55,hits:4,bonus:['bleed',1.2],ic:'attacks/sword-flaming',d:'Hedefinin üzerine art arda kesikler indirirsin.'},
  w12:{n:'Kan Hasadı',lv:60,cost:46,tgt:'all',el:'phys',pow:.86,drain:1,st:[['bleed',.38,2]],ic:'attacks/claws-flaming',d:'Düşmanların arasına dalar, her darbeyle yeniden güç bulursun.'},
  w14:{n:'Kıyamet Darbesi',lv:80,cost:56,tgt:'one',el:'phys',pow:2.1,det:['bleed',.4],ic:'attacks/greatsword-human',d:'Rakibin yaralarındaki kanı tek bir yıkıcı darbeyle dışarı savurursun.'},
  w24:{n:'Yüz Parça',lv:90,cost:62,tgt:'one',el:'phys',pow:.43,hits:6,bonus:['bleed',1.25],ic:'attacks/scythe',d:'Hedefini göz açtırmadan art arda gelen kesiklerle kuşatırsın.'},

  w4:{n:'Karşı Duruş',lv:10,cost:18,tgt:'self',buff:[['defup',3],['shield',2]],cd:3,ic:'attacks/heater-shield',d:'Kalkanını kaldırıp gelecek darbeye karşı yerini sağlamlaştırırsın.'},
  w6:{n:'Savaş Narası',lv:20,cost:24,tgt:'allies',buff:[['atkup',3]],ic:'attacks/warblade',d:'Savaş narasıyla takım arkadaşlarını hücuma kaldırırsın.'},
  w7:{n:'Kışkırtma',lv:40,cost:22,tgt:'self',buff:[['taunt',3],['defup',3]],cd:3,ic:'attacks/rectangular-shield',d:'Düşmanlarına meydan okuyup dikkatlerini üzerine çekersin.'},
  w9:{n:'Sarsıcı Darbe',lv:60,cost:32,tgt:'one',el:'phys',pow:1.35,st:[['stun',.35,1],['defdn',.4,2]],ic:'attacks/hammer-dwarven',d:'Ağır vuruşunla rakibinin dengesini altüst edersin.'},
  w25:{n:'Son Kale',lv:80,cost:48,tgt:'allies',buff:[['shield',3],['defup',3],['regen',2]],cd:4,ic:'attacks/heater-shield',d:'Takım arkadaşlarının etrafında aşılması güç bir savunma hattı kurarsın.'},
  w26:{n:'Karşı Darbe',lv:90,cost:54,tgt:'one',el:'phys',pow:1.85,pierce:.2,buff:[['defup',2]],ic:'attacks/mace-and-chain',d:'Rakibinin saldırısını savuşturduktan sonra açık verdiği anda karşılık verirsin.'},

  pa1:{n:'Kutsal Darbe',lv:30,cost:28,tgt:'one',el:'holy',pow:1.7,st:[['blind',.35,2]],ic:'attacks/sword-holy',group:'paladin',d:'Silahını kutsal enerjiyle kaplayıp hedefinin üzerine indirirsin.'},
  pa2:{n:'Işık Kalkanı',lv:40,cost:30,tgt:'allies',buff:[['shield',3]],ic:'attacks/lightbeam',group:'paladin',d:'Bir dostunun çevresinde ışıkla örülmüş koruyucu bir kalkan oluşturursun.'},
  pa3:{n:'Şifalı Dokunuş',lv:50,cost:28,tgt:'ally',heal:1.0,cure:1,ic:'attacks/druidstaff',group:'paladin',d:'Işığın gücüyle bir dostunun yaralarını sararsın.'},
  pa4:{n:'Yargı',lv:60,cost:38,tgt:'all',el:'holy',pow:1.25,st:[['stun',.22,1]],ic:'attacks/hammer-dwarven-runic',group:'paladin',d:'Kutsal hükmünü savaş alanındaki düşmanların üzerine indirirsin.'},
  pa5:{n:'Kutsal Zırh',lv:80,cost:36,tgt:'self',buff:[['defup',4],['shield',3],['regen',3]],cd:4,ic:'attacks/rectangular-shield',group:'paladin',d:'Kendini kutsal bir korumayla sarıp yaklaşan saldırılara hazırlanırsın.'},
  pa6:{n:'Meleklerin Gazabı',lv:90,cost:58,tgt:'all',el:'holy',pow:2.2,bonus:['stun',1.4],ic:'attacks/lightbeam',group:'paladin',d:'Gökyüzünden inen kutsal güçle savaş alanını aydınlatırsın.'},

  be1:{n:'Kanlı Yarma',lv:30,cost:28,tgt:'one',el:'phys',pow:1.5,st:[['bleed',.68,3]],ic:'attacks/axe-deathblade',group:'berserker',d:'Dizginlenmemiş öfkeni tek bir düşmana yöneltirsin.'},
  be2:{n:'Öfke Patlaması',lv:40,cost:22,tgt:'self',buff:[['atkup',4],['haste',3]],cd:4,ic:'attacks/frenzy',group:'berserker',d:'Acıyı hiçe sayıp kendini saldırının ritmine bırakırsın.'},
  be3:{n:'Kemik Kıran',lv:50,cost:34,tgt:'one',el:'phys',pow:.82,hits:3,st:[['stun',.22,1]],ic:'attacks/hammer',group:'berserker',d:'Rakibinin üzerine art arda üç ezici darbe indirirsin.'},
  be4:{n:'Kızıl Girdap',lv:60,cost:44,tgt:'all',el:'phys',pow:1.05,hits:2,drain:1,st:[['bleed',.4,3]],ic:'attacks/warblade-red',group:'berserker',d:'Düşmanların arasında dönerek önüne çıkan herkesi biçersin.'},
  be5:{n:'Acı Yok',lv:80,cost:30,tgt:'self',buff:[['regen',4],['defup',2]],cure:1,cd:4,ic:'attacks/claws',group:'berserker',d:'Acıya boyun eğmez, yaralarına rağmen savaşmaya devam edersin.'},
  be6:{n:'Katliam',lv:90,cost:60,tgt:'all',el:'phys',pow:.86,hits:3,rand:1,st:[['bleed',.55,3]],ic:'attacks/battleaxe',group:'berserker',d:'Kontrolsüz bir saldırı dalgasıyla savaş alanını kasıp kavurursun.'},
  aw_paladin0:{n:'Işığın Kılıcı',lv:72,cost:55,tgt:'one',el:'holy',pow:3.2,ic:'attacks/sword-holy',group:'paladin_awk',d:'Kılıcını saf ışığa dönüştürüp tek bir hedefe hükmünü verirsin.'},
  aw_paladin1:{n:'Kutsal Kale',lv:88,cost:58,tgt:'allies',buff:[['shield',4],['defup',4],['regen',4]],ic:'attacks/heater-shield',group:'paladin_awk',d:'Takımını kutsal bir kalenin içine alırsın.'},
  aw_berserker0:{n:'Kızıl Fırtına',lv:72,cost:62,tgt:'all',el:'phys',pow:1.15,hits:5,rand:1,drain:1,ic:'attacks/warblade-red',group:'berserker_awk',d:'Öfken patlar; önüne çıkan düşmanlara durmaksızın saldırırsın.'},
  aw_berserker1:{n:'Ölümsüz Öfke',lv:88,cost:58,tgt:'self',buff:[['atkup',5],['regen',4],['haste',4]],cure:1,ic:'attacks/frenzy',group:'berserker_awk',d:'Bedenini son sınırına kadar zorlarsın.'}
 };
 for(const id in SKILLS)patchSkill(id,SKILLS[id]);
  if(SK.warrior)SK.warrior.sort((a,b)=>a.lv-b.lv);

 function cloneList(v){return Array.isArray(v)?v.map(x=>Array.isArray(x)?x.slice():x):v}
 function ensureStatus(s,key,chance,duration){
  s.st=cloneList(s.st)||[];
  const cur=s.st.find(x=>x[0]===key);
  if(cur){cur[1]=Math.max(cur[1],chance);cur[2]=Math.max(cur[2],duration)}
  else s.st.push([key,chance,duration]);
 }
 function ensureBuff(s,key,duration){
  s.buff=cloneList(s.buff)||[];
  const cur=s.buff.find(x=>x[0]===key);
  if(cur)cur[1]=Math.max(cur[1],duration);
  else s.buff.push([key,duration]);
 }
 const WEVOLVE={
  w1:[{rank:1,text:'Zırh delme artar ve savunma kırığı daha uzun sürer.'},{rank:3,text:'Darbe kanama da açar; açılış kombosu daha güvenli olur.'},{rank:5,text:'Savunması kırılmış hedefe ayrıca infaz baskısı kurar.'}],
  w2:[{rank:1,text:'Sersemletme süresi uzar ve maliyet biraz düşer.'},{rank:3,text:'Hedefin savunmasını da kırar.'},{rank:5,text:'Vuruş sana kısa savunma artışı kazandırır.'}],
  w4:[{rank:1,text:'Kalkan ve savunma süresi uzar.'},{rank:3,text:'Duruş yenilenme de verir.'},{rank:5,text:'Bekleme süresi azalır; daha sık rotasyona girer.'}],
  w6:[{rank:1,text:'Naraya hız da eklenir.'},{rank:3,text:'Takım küçük bir kalkan kazanır.'},{rank:5,text:'Nara daha uzun sürer ve daha kolay zincir kurdurur.'}],
  w7:[{rank:1,text:'Meydan okuma daha uzun sürer.'},{rank:3,text:'Kullanırken kalkan kazanırsın.'},{rank:5,text:'Rakibin saldırısını da zayıflatır.'}],
  w9:[{rank:1,text:'Sersemletme baskısı yükselir.'},{rank:3,text:'Savunma kırığı ağırlaşır.'},{rank:5,text:'Vuruş alan baskısına dönüşüp yavaşlatır.'}],
  w10:[{rank:1,text:'Bir ek dönüş kazanır.'},{rank:3,text:'Kanama daha güvenilir hâle gelir.'},{rank:5,text:'Kasırga seni hızlandırır; sonraki skill’e geçişi hızlandırır.'}],
  w11:[{rank:1,text:'Bir ek kesik daha atarsın.'},{rank:3,text:'Kanayan hedefte savunma delmeye başlar.'},{rank:5,text:'Son vuruş sersemletme baskısı kurar.'}],
  w12:[{rank:1,text:'Kanama süresi uzar.'},{rank:3,text:'Can çalma oranı yükselir.'},{rank:5,text:'Hasat sonrası kısa saldırı artışı alırsın.'}],
  w14:[{rank:1,text:'Kanama patlatması daha sert vurur.'},{rank:3,text:'Hedef bitmezse yine de kanama bırakır.'},{rank:5,text:'İnfaz eşiği açılır; finisher kimliği güçlenir.'}],
  w15:[{rank:1,text:'Kanama daha uzun sürer.'},{rank:3,text:'Savunma kırığı da eklenir.'},{rank:5,text:'Kanayan hedefe ek hasar açılır.'}],
  w17:[{rank:1,text:'Stun baskısı yükselir.'},{rank:3,text:'Savunma kırığı daha ağır olur.'},{rank:5,text:'Kullanım seni de savunmaya hazırlar.'}],
  w18:[{rank:1,text:'Zırh delme ciddi biçimde artar.'},{rank:3,text:'Açtığı savunma boşluğu daha uzun sürer.'},{rank:5,text:'Aynı anda kanama da açar.'}],
  w19:[{rank:1,text:'İnfaz eşiği genişler.'},{rank:3,text:'Kanayan hedefte daha ölümcül olur.'},{rank:5,text:'Öldürürse bekleme akışın hızlanır; temizleyici finisher olur.'}],
  w20:[{rank:1,text:'Daha fazla öfke ve kısa hız kazanırsın.'},{rank:3,text:'Bekleme süresi düşer; rotasyona güvenli girer.'},{rank:5,text:'Savunma artışı da verir; sadece spam tuşu olmaktan çıkar.'}],
  w24:[{rank:1,text:'Yedinci kesik eklenir.'},{rank:3,text:'Kanayan hedefte kritik baskısı kurar.'},{rank:5,text:'Son zincir sersemletme ihtimali kazanır.'}],
  w25:[{rank:1,text:'Takım kalkanı güçlenir ve uzar.'},{rank:3,text:'Hızlı iyileşme eklenir.'},{rank:5,text:'Savunma hattı hücum hazırlığı da sunar.'}],
  w26:[{rank:1,text:'Karşı darbe daha çok deler.'},{rank:3,text:'Rakibi sersemletme baskısı kurar.'},{rank:5,text:'Kullanım sonrası kendi savunmanı yeniden örer.'}],
  w27:[{rank:1,text:'Darbe daha sert delmeye başlar.'},{rank:3,text:'Kanayan hedefte infaz eşiği büyür.'},{rank:5,text:'Son formu hem kanama patlatır hem de hüküm darbesine dönüşür.'}]
 };
 function applyWarriorEvolution(s,rank){
  if(!s||s.cls!=='warrior')return s;
  if(rank>=5){
   switch(s.id){
    case 'w1': s.pierce=(s.pierce||0)+.15; ensureStatus(s,'defdn',.8,3); break;
    case 'w2': s.cost=Math.max(10,(s.cost||0)-2); ensureStatus(s,'stun',.52,2); break;
    case 'w4': ensureBuff(s,'shield',3); break;
    case 'w6': ensureBuff(s,'haste',2); break;
    case 'w7': ensureBuff(s,'taunt',4); break;
    case 'w9': ensureStatus(s,'stun',.45,1); break;
    case 'w10': s.hits=(s.hits||1)+1; break;
    case 'w11': s.hits=(s.hits||1)+1; break;
    case 'w12': ensureStatus(s,'bleed',.45,3); s.drain=1.2; break;
    case 'w14': s.det=['bleed',.55]; break;
    case 'w15': ensureStatus(s,'bleed',.82,4); break;
    case 'w17': ensureStatus(s,'stun',.4,1); break;
    case 'w18': s.pierce=(s.pierce||0)+.15; break;
    case 'w19': s.exec=Math.max(s.exec||0,.36); break;
    case 'w20': s.mpgain=(s.mpgain||0)+.12; ensureBuff(s,'haste',1); break;
    case 'w24': s.hits=(s.hits||1)+1; break;
    case 'w25': ensureBuff(s,'shield',4); break;
    case 'w26': s.pierce=(s.pierce||0)+.15; break;
    case 'w27': s.pierce=(s.pierce||0)+.18; break;
   }
  }
  if(rank>=3){
   switch(s.id){
    case 'w1': ensureStatus(s,'bleed',.45,2); break;
    case 'w2': ensureStatus(s,'defdn',.55,2); break;
    case 'w4': ensureBuff(s,'regen',3); break;
    case 'w6': ensureBuff(s,'shield',2); break;
    case 'w7': ensureBuff(s,'shield',2); break;
    case 'w9': ensureStatus(s,'defdn',.6,3); break;
    case 'w10': ensureStatus(s,'bleed',.6,3); break;
    case 'w11': s.pierce=Math.max(s.pierce||0,.25); break;
    case 'w12': s.drain=1.45; break;
    case 'w14': ensureStatus(s,'bleed',.7,2); break;
    case 'w15': ensureStatus(s,'defdn',.5,2); break;
    case 'w17': ensureStatus(s,'defdn',.75,3); break;
    case 'w18': ensureStatus(s,'defdn',.9,4); break;
    case 'w19': s.bonus=['bleed',1.45]; break;
    case 'w20': s.cd=2; break;
    case 'w24': s.critB=(s.critB||0)+25; break;
    case 'w25': ensureBuff(s,'regen',3); break;
    case 'w26': ensureStatus(s,'stun',.4,1); break;
    case 'w27': s.exec=Math.max(s.exec||0,.33); break;
   }
  }
  if(rank>=5){
   switch(s.id){
    case 'w1': s.bonus=['defdn',1.45]; s.exec=Math.max(s.exec||0,.22); break;
    case 'w2': ensureBuff(s,'defup',2); break;
    case 'w4': s.cd=Math.max(1,(s.cd||3)-1); break;
    case 'w6': ensureBuff(s,'atkup',4); break;
    case 'w7': ensureStatus(s,'atkdn',.55,2); break;
    case 'w9': s.tgt='all'; ensureStatus(s,'slow',.6,2); s.pow=+(s.pow*.9).toFixed(2); break;
    case 'w10': ensureBuff(s,'haste',2); break;
    case 'w11': ensureStatus(s,'stun',.3,1); break;
    case 'w12': ensureBuff(s,'atkup',2); break;
    case 'w14': s.exec=Math.max(s.exec||0,.32); break;
    case 'w15': s.bonus=['bleed',1.45]; break;
    case 'w17': ensureBuff(s,'defup',2); break;
    case 'w18': ensureStatus(s,'bleed',.65,3); break;
    case 'w19': s.cd=Math.max(1,(s.cd||skBaseCd(s))-1); break;
    case 'w20': ensureBuff(s,'defup',2); break;
    case 'w24': ensureStatus(s,'stun',.25,1); break;
    case 'w25': ensureBuff(s,'atkup',2); break;
    case 'w26': ensureBuff(s,'defup',4); break;
    case 'w27': s.det=['bleed',.65]; break;
   }
  }
  return s;
 }
 function evolutionText(id,rank){
  const rows=WEVOLVE[id]||[];
  return rows.map(x=>'<span class="'+(rank>=x.rank?'ok':'mt')+'">'+(x.rank===5?'Final':'K'+x.rank)+': '+x.text+'</span>').join('<br>');
 }

 /* Eski Warrior yetenekleri artık ağaç dışında öğrenilemez. */
 for(const id of Object.keys(SKX)){
  const s=SKX[id];
  if(s&&s.cls==='warrior'&&/^w\d+$/.test(id)&&!SKILLS[id])s.group='legacy';
 }
 for(const id of Object.keys(CTALN))if(CTALN[id]&&CTALN[id].cls==='warrior')delete CTALN[id];

 function addActive(B,id,tier,level){
  const s=SKX[id],lv=level||WLV[tier],awk=!!(B.sub&&s.group===B.sub+'_awk');
  const N={id:'wt_'+B.k+'_a'+B.nodes.filter(x=>x.kind==='act').length,kind:'act',act:id,n:s.n,lv,max:WACTIVE_MAX,tier,req:WREQ[tier],b:B.k,cls:'warrior',pos:tier,d:s.d,awk};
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
  [['w1',0],['w15',1],['w17',3],['w18',5],['w19',7],['w27',9],['w2',0]],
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
  [['w20',0],['w10',2],['w11',3],['w12',5],['w14',7],['w24',9]],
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
  [['w4',1],['w6',3],['w7',5],['w9',7],['w25',8],['w26',9]],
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

 /* 7Soul 496 RPG Icons — OpenGameArt CC0 atlas. Her savaşçı düğümüne ayrı ikon. */
 const WARRIOR_ACTIVE_ICONS={
  w1:'S_Sword01',w15:'S_Sword02',w17:'S_Physic01',w18:'S_Sword03',w19:'S_Sword04',w27:'S_Sword05',
  w20:'S_Fire01',w10:'S_Axe01',w11:'S_Sword06',w12:'S_Poison01',w14:'S_Physic02',w24:'S_Sword07',
  w4:'S_Buff01',w6:'S_Buff02',w7:'S_Shadow01',w9:'S_Axe02',w25:'S_Buff03',w26:'S_Sword08',
  pa1:'S_Holy01',pa2:'S_Holy02',pa3:'S_Holy03',pa4:'S_Holy04',pa5:'S_Holy05',pa6:'S_Holy06',
  be1:'S_Axe03',be2:'S_Fire02',be3:'S_Axe04',be4:'S_Axe05',be5:'S_Buff04',be6:'S_Shadow02',
  aw_paladin0:'S_Light01',aw_paladin1:'S_Holy07',aw_berserker0:'S_Fire03',aw_berserker1:'S_Shadow03'
 };
 const WARRIOR_PASSIVE_ICONS={
  arm:['S_Dagger02','S_Dagger03','S_Sword09','S_Poison02','S_Shadow04','S_Buff05','S_Sword10','S_Axe06','S_Poison03','S_Wind01'],
  fury:['S_Fire04','S_Shadow05','S_Poison04','S_Poison05','S_Poison06','S_Axe07','S_Shadow06','S_Light02','S_Shadow07','S_Wind02'],
  prot:['E_Metal01','E_Metal02','E_Metal03','E_Metal04','P_Red01','S_Wind03','P_Red02','E_Metal05','S_Shadow08','P_Red03'],
  gen:['P_Red04','E_Metal06','S_Wind04','S_Earth01','S_Fire05','P_Red05','S_Wind05','S_Poison07','S_Buff06','P_Red06'],
  paladin:['S_Holy08','P_Red07','E_Metal07','S_Light03','S_Holy09','S_Shadow09'],
  berserker:['S_Fire06','S_Fire07','S_Shadow10','S_Poison08','S_Poison09','S_Shadow11']
 };
 const WARRIOR_NODE_ICONS={};
 for(const B of WBRANCHES){
  let pi=0;
  for(const N of B.nodes){
   const key=N.act?WARRIOR_ACTIVE_ICONS[N.act]:(WARRIOR_PASSIVE_ICONS[B.k]||[])[pi++];
   if(key&&typeof IC7==='object'&&IC7[key]!=null)WARRIOR_NODE_ICONS[N.id]=key;
  }
 }
 skillIcon=function(s,style){
  const key=s&&s.cls==='warrior'&&WARRIOR_ACTIVE_ICONS[s.id];
  if(key&&IC7[key]!=null)return '7:'+key;
  return oldSkillIcon.apply(this,arguments);
 };
 t9Ico=function(N,sz){
  const key=N&&N.cls==='warrior'&&WARRIOR_NODE_ICONS[N.id];
  if(key&&IC7[key]!=null)return icoHTML('7:'+key,sz);
  return oldT9Ico.apply(this,arguments);
 };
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
  for(const id in p.tal||[]){const N=CTALN[id];if(!N||N.cls!=='warrior')continue;const rank=Math.max(0,Math.floor(p.tal[id]||0)),freeRank=t9Free(p,id)?1:0;const spent=Math.max(0,rank-freeRank);if(!b||N.b===b)total+=spent}
  return total;
 };

 /* Kayıtta hem dağılımı hem ücretsiz başlangıç kademesini sakla. */
 if(Array.isArray(SAVEF)&&!SAVEF.includes('talFree'))SAVEF.push('talFree');
 function starterNodes(){return WBRANCHES.flatMap(b=>b.nodes).filter(n=>n.act==='w1'||n.act==='w2'||n.act==='w20')}
 t9Ensure=function(p){
  if(!p||p.cls!=='warrior')return oldEnsure(p);
  p.tal=p.tal||{};
  if(p.tal.__wTalentVersion!==4){
   p.tal={__wTalentVersion:4};p.talFree={};p.sk={w1:1,w2:1,w20:1};p.load=['w1','w2','w20'];
   const keep={};for(const id in p.ps||{})if(!PSX[id]||PSX[id].cls!=='warrior')keep[id]=p.ps[id];p.ps=keep;
   p.psl=(p.psl||[]).filter(id=>!PSX[id]||PSX[id].cls!=='warrior');
   for(const S of starterNodes()){p.tal[S.id]=1;p.talFree[S.id]=1;}
  }else{
   p.talFree=p.talFree||{};p.sk=p.sk||{};p.load=p.load||[];
   for(const S of starterNodes()){if(!p.tal[S.id])p.tal[S.id]=1;p.talFree[S.id]=1;if(S.act){p.sk[S.act]=Math.max(1,Math.min(5,p.sk[S.act]||1))};if(S.act&&!p.load.includes(S.act)&&p.load.length<loadSlots(p))p.load.push(S.act)}
  }
  // Önceki sürümde ücretsiz başlangıç düğümleri puansızca yükseltilebiliyordu.
  // Eski kayıttaki bu fazladan kademeleri, mevcut puan bütçesine sığana kadar geri al.
  let over=Math.max(0,talSpent(p)-talPts(p));
  if(over>0)for(const S of starterNodes()){
   const rank=Math.max(1,Math.floor(p.tal[S.id]||1)),cut=Math.min(rank-1,over);
   if(cut){p.tal[S.id]=rank-cut;over-=cut}
   if(!over)break;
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
 function warriorTripodState(id){
  const p=typeof G!=='undefined'&&G?G.p:null,state=p&&p.skm&&p.skm[id]||{},steps=state.steps||{};
  return [1,3,5].map(rank=>{const opt=steps[rank],row=(WEVOLVE[id]||[]).find(x=>x.rank===rank);return{rank,name:opt?(warriorUpgradeOptions(SKX[id]._eldoria.branch).find(o=>o.id===opt)||{}).name||opt:'—',desc:row?row.text:'',picked:!!opt}});
 }
 function warriorDescription(s,r){
  r=Math.max(1,r||1);const mul=skRankMul(r),a=[];
  const target={one:'tek hedef',all:'tüm düşmanlar',self:'kendine',ally:'tek dosta',allies:'tüm takıma',dead:'düşen dosta'};
  if(s.pow)a.push('Hasar: '+Math.round(s.pow*mul*100)+'%'+(s.hits>1?' · '+s.hits+' vuruş':''));
  if(s.heal)a.push('İyileştirme: '+Math.round(s.heal*mul*100)+'%');
  if(target[s.tgt])a.push('Hedef: '+target[s.tgt]);
  if(s.el&&s.pow)a.push('Hasar türü: '+(s.el==='phys'?'Fiziksel':EL[s.el]?EL[s.el].n:s.el));
  if(s.cost)a.push('Öfke bedeli: '+s.cost);
  if(s.pierce)a.push('Hedefin savunmasının %'+Math.round(s.pierce*100)+'’sini aşar');
  if(s.st)for(const x of s.st){
   const chance=Math.min(1,x[1]*(1+(r-1)*.05)),key=x[0],duration=x[2]+(r>=5?1:0);
   if(key==='defdn')a.push('%'+Math.round(chance*100)+' şansla savunmayı %35 azaltır ('+duration+' tur)');
   else if(key==='atkdn')a.push('%'+Math.round(chance*100)+' şansla saldırıyı %30 azaltır ('+duration+' tur)');
   else a.push('%'+Math.round(chance*100)+' şansla '+effectName(key)+' uygular ('+duration+' tur)');
  }
  if(s.buff)for(const b of s.buff){const dur=b[1]+Math.floor((r-1)/2);a.push(effectName(b[0])+' ('+dur+' tur)');}
  if(s.bonus){const pct=Math.round((s.bonus[1]-1)*100);a.push(effectName(s.bonus[0])+' durumundaki hedefe %'+pct+' fazla hasar');}
  if(s.exec)a.push('Canı %'+Math.round(s.exec*100)+' altındaki hedefe 2 kat hasar');
  if(s.det)a.push('Hedefteki kanamayı tüketir; kalan her tur için hasarı %'+Math.round(s.det[1]*100)+' artırır');
  if(s.drain)a.push('Verdiğin hasarın %40’ı kadar can yenilersin');
  if(s.mpgain)a.push(Math.round(s.mpgain*100)+' Öfke kazanırsın');
  if(s.cure)a.push('Üzerindeki olumsuz etkileri temizler');
  if(s._eldoria&&s._eldoria.kind)a.push('Rol: '+(s._eldoria.kind==='primer'?'Hazırlık / Kombo kurucu':'Bitirici / Kombo tüketici'));
  const tripods=warriorTripodState(s.id).map(x=>(x.rank===5?'Final':'K'+x.rank)+': '+x.name+(x.picked&&x.desc?' — '+x.desc:''));
  a.push('Tripodlar: '+tripods.join(' | '));
  return a.join(' · ');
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
   applyWarriorEvolution(o,rank);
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
  const labels={atkP:['Saldırı',100,'%'],crit:['Kritik şansı',1,'%'],critd:['Kritik hasarı',1,'%'],first:['İlk hamle hasarı',100,'%'],pierce:['Zırh delme',100,'%'],exP:['Düşük canlı hedeflere hasar',100,'%'],life:['Can çalma',1,'%'],boss:['Elit ve boss hasarı',100,'%'],hpP:['Azami can',100,'%'],defP:['Savunma',100,'%'],eva:['Kaçınma',1,'%'],thorns:['Hasar yansıtma',100,'%'],ctr:['Karşı saldırı şansı',100,'%'],regen:['Tur başına can yenileme',100,'%'],pot:['İksir etkisi',100,'%'],low:['Düşük candayken hasar',100,'%'],rageP:['Öfke kazanımı',100,'%'],heal:['İyileştirme gücü',100,'%'],stCh:['Durum etkisi şansı',100,'%'],dot:['Zamanla hasar etkileri',100,'%'],spd:['Hız',1,''],kill:['Öldürünce can yenileme',100,'%'],mpP:['Azami kaynak',100,'%'],mpT:['Tur başına kaynak yenileme',100,'%'],el_phys:['Fiziksel hasar',100,'%'],el_holy:['Kutsal hasar',100,'%']};
  const out=[];
  for(const k in N.fx||[]){
   const L=labels[k];if(!L)continue;
   const total=N.fx[k]*L[1]*(rank||0);
   out.push(L[0]+' +'+(Number.isInteger(total)?total:total.toFixed(2).replace(/0+$/,'').replace(/\.$/,''))+L[2]);
  }
  return out.join(' · ');
 }
 function warriorDetail(p,N,B){
  const r=(p.tal||{})[N.id]||0,st=nodeState(p,N),s=N.act&&SKX[N.act];
  let h='<div class="t9d" style="--tc:'+B.c+'"><div class="t9dh"><div class="t9di '+N.kind+'">'+t9Ico(N,56)+'</div><div><small>'+(s?'Aktif Yetenek':'Pasif')+(N.awk?' · Uyanış':'')+'</small><h4>'+N.n+'</h4><span class="mt">'+B.n+' · Seviye '+N.lv+'</span></div></div>';
  if(s){
   h+='<p>'+s.d+'</p>';
   if(r>0)h+='<div class="t9st">'+warriorDescription(s,r)+'</div>';
   if(r<N.max)h+='<div class="t9next"><small>'+(r?'Sonraki kademe · K'+(r+1):'Açıldığında · K1')+'</small><p>'+warriorDescription(s,Math.max(1,r+1))+'</p></div>';
   if(WEVOLVE[s.id])h+='<div class="t9next"><small>Tripod eşikleri · K1 · K3 · Final</small><p>'+evolutionText(s.id,r)+'</p></div>';
  }else{
   h+='<div class="t9st">'+passiveEffectText(N,r)+'</div>';
   if(r<N.max)h+='<div class="t9next"><small>'+(r?'Sonraki kademe · K'+(r+1):'Açılınca · K1')+'</small><p>'+passiveEffectText(N,r+1)+'</p></div>';
  }
  h+='<div class="t9rk">'+(N.max>8?'<small>'+(s?'K5 · K10 · Final':'')+'</small>':(N.max>1?Array.from({length:N.max},(_,i)=>'<i class="'+(i<r?'on':'')+'"></i>').join(''):''))+'<b>'+r+' / '+N.max+'</b></div>';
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
  let h='<div class="t9"><div class="t9top"><div class="t9pt"><b>'+free+'</b><span>boş yetenek puanı</span></div>';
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
  h+='</div><div class="t9side">'+warriorDetail(p,sel,B)+'<div class="t9sum"><h5>Dağılımın</h5>'+WBRANCHES.filter(b=>talSpent(p,b.k)).map(b=>'<div><span style="color:'+b.c+'">'+b.n+'</span><b>'+talSpent(p,b.k)+'</b></div>').join('')+'<p class="mt">Toplam '+talPts(p)+' puan · '+(talPts(p)-free)+' harcandı</p><p class="mt">Puanlarını dallar arasında paylaştırabilir, seçili dalı sıfırlayarak farklı bir savaş düzeni deneyebilirsin.</p></div></div></div></div>';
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


 function warriorSkillRoleLabel(s){
  const kind=s&&s._eldoria&&s._eldoria.kind;
  if(kind==='primer')return 'Hazırlık';
  if(kind==='finisher')return 'Bitirici';
  return s&&s.buff&&!s.pow?'Destek':'Teknik';
 }
 function warriorSkillComboHint(s){
  if(!s||!s._eldoria)return 'Rotasyonda kendi alanını kurar.';
  const ed=s._eldoria;
  if(ed.kind==='primer')return 'Kombo açar, hedefi işaretler veya sonraki darbe için zemin hazırlar.';
  if(ed.kind==='finisher')return 'Hazırlanmış hedefi tüketir, zinciri bitirir ve baskıyı tepeye taşır.';
  return 'Ritmi korur, döngüyü besler ve araya güvenli utility yerleştirir.';
 }
 function warriorSkillStatsHTML(s,r){
  const p=G.p,o=heroSkills(p).find(x=>x.id===s.id)||Object.assign({},s,{rank:r||1}),rows=[];
  if(o.pow)rows.push(['Vuruş gücü','x'+o.pow+(o.hits>1?' · '+o.hits+' vuruş':'')]);
  if(o.heal)rows.push(['İyileştirme','%'+Math.round(o.heal*100)]);
  rows.push(['Hedef',({one:'Tek hedef',all:'Alan',self:'Kendin',ally:'Bir dost',allies:'Takım',dead:'Düşen dost'}[o.tgt]||'Özel')]);
  rows.push(['Bedel',(o.cost||0)+' '+CLS[p.cls].res]);
  rows.push(['Hasar türü',o.pow?(o.el==='phys'?'Fiziksel':EL[o.el]?EL[o.el].n:o.el):'Destek']);
  rows.push(['Kombo rolü',warriorSkillRoleLabel(o)]);
  return '<div class="wsb-stat-grid">'+rows.map(x=>'<div class="wsb-stat"><small>'+x[0]+'</small><b>'+x[1]+'</b></div>').join('')+'</div>';
 }
 function warriorTripodHTML(s){
  return '<div class="wsb-tripods">'+warriorTripodState(s.id).map(x=>'<div class="wsb-tripod'+(x.picked?' picked':'')+'"><small>'+(x.rank===5?'Final':'K'+x.rank)+'</small><b>'+esc(x.name)+'</b><span>'+esc(x.desc||'Henüz seçim yapılmadı.')+'</span></div>').join('')+'</div>';
 }
 function warriorSkillFlowHTML(s){
  if(!s||!s._eldoria)return '';
  const role=warriorSkillRoleLabel(s),combo=warriorSkillComboHint(s),family=(s._eldoria&&s._eldoria.family)||'Savaş zinciri';
  const beats=[['Rol',role],['Kullanım',combo],['Hat',family]];
  return '<div class="wsb-flow">'+beats.map(x=>'<div class="wsb-flow-row"><small>'+x[0]+'</small><b>'+esc(x[1])+'</b></div>').join('')+'</div>';
 }
 function warriorCatalogBranch(skill){
  const branches=ELDORIA_SKILL_CATALOG&&ELDORIA_SKILL_CATALOG.warrior&&ELDORIA_SKILL_CATALOG.warrior.branches||[];
  const key=skill&&skill._eldoria&&skill._eldoria.branch;
  return branches.find((b,i)=>b.id===key||i===key)||branches[0]||{id:'steel',n:'Çelik Hattı',d:'',color:(ELDORIA_SKILL_CATALOG.warrior&&ELDORIA_SKILL_CATALOG.warrior.color)||'#d8c9a8'};
 }
 function warriorSkillCardHTML(s,sel){
  const p=G.p,r=Math.max(0,p.sk[s.id]||0),on=(p.load||[]).includes(s.id),branch=warriorCatalogBranch(s),role=warriorSkillRoleLabel(s),color=(EL[s.el]&&s.pow?EL[s.el].c:branch&&branch.color)||(ELDORIA_SKILL_CATALOG.warrior&&ELDORIA_SKILL_CATALOG.warrior.color)||'#d8c9a8';
  return '<button type="button" class="wsb-card'+(sel&&sel.id===s.id?' sel':'')+(on?' on':'')+(r?'':' lock')+'" style="--wsb-accent:'+color+'" data-act="sksel:'+s.id+'" data-wsb-skill="'+s.id+'">'
   +'<div class="wsb-card-top">'+icoHTML(skillIcon(s,CLS[p.cls].style),42)+'<div class="wsb-card-copy"><b>'+esc(s.n)+'</b><small>'+esc(branch.n)+' · '+role+'</small></div>'+(on?'<em>Kuşanıldı</em>':'')+'</div>'
   +'<div class="wsb-card-meta"><span>'+skType(s)+'</span><span>'+(s.cost||0)+' Öfke</span><span>'+(r?'K'+r+'/5':'Sv '+s.lv)+'</span></div>'
   +'<div class="wsb-card-combo">'+esc(warriorSkillComboHint(s))+'</div></button>';
 }
 function warriorSkillLoadoutHTML(){
  const p=G.p,L=p.load||[],max=loadSlots(p);
  let h='<section class="wsb-loadout"><div class="wsb-section-head"><div><small>Savaş Dizilimi</small><h5>Kuşanılan Teknikler</h5></div><b>'+L.length+' / '+max+'</b></div><div class="wsb-loadout-grid">';
  for(let i=0;i<max;i++){
   const id=L[i],s=id&&SKX[id];
   h+=s?'<button type="button" class="wsb-slot" data-act="sksel:'+id+'" data-wsb-skill="'+id+'"><i>'+(i+1)+'</i>'+icoHTML(skillIcon(s,CLS[p.cls].style),34)+'<span><b>'+esc(s.n)+'</b><small>K'+Math.max(1,G.p.sk[id]||1)+' · '+(s.cost||0)+' Öfke</small></span></button>':'<div class="wsb-slot empty"><i>'+(i+1)+'</i><span><b>Boş Yuva</b><small>Bir teknik kuşan</small></span></div>';
  }
  return h+'</div></section>';
 }
 function warriorSkillBookHTML(){
  const p=G.p,all=classSkills(p),f=G.skF||'all',free=talPts(p)-talSpent(p);
  const list=all.filter(s=>f==='new'?!p.sk[s.id]:(p.sk[s.id]&&(f==='all'||skCat(s)===f)));
  const sel=(G.skSel&&all.find(x=>x.id===G.skSel))||list[0]||all.find(x=>p.sk[x.id])||all[0];
  G.skSel=sel&&sel.id;
  let h='<div class="wsb-shell"><section class="wsb-hero"><div class="wsb-hero-crest">⚔</div><div class="wsb-hero-copy"><small>ELDORIA / SAVAŞÇI SINIFI</small><h2>Savaş Sanatları</h2><p>Yetenekler, kombo rolleri ve tripod gelişimleri tek panelde. Rotasyonunu kur, bitiricilerini hizala ve dizilimini savaş sahnesine göre şekillendir.</p></div><div class="wsb-hero-stats"><div><small>Kuşanılan</small><b>'+(p.load||[]).length+' / '+loadSlots(p)+'</b></div><div><small>Açık Teknik</small><b>'+all.filter(x=>p.sk[x.id]).length+'</b></div><div><small>Boş Puan</small><b>'+free+'</b></div></div></section>';
  h+=warriorSkillLoadoutHTML();
  h+='<section class="wsb-main"><div class="wsb-left"><div class="wsb-filterbar">'+[['all','Tümü'],['one','Tek Hedef'],['aoe','Alan'],['sup','Destek'],['new','Kilitli']].map(([k,n])=>'<button type="button" class="tab sm'+(f===k?' on':'')+'" data-act="skf:'+k+'" data-wsb-filter="'+k+'">'+n+'</button>').join('')+'</div>';
  for(const branch of ELDORIA_SKILL_CATALOG.warrior.branches){
   const branchSkills=list.filter(x=>x._eldoria&&x._eldoria.branch===branch.id);
   if(!branchSkills.length)continue;
   const learned=branchSkills.filter(x=>p.sk[x.id]).length;
   h+='<section class="wsb-branch" style="--wsb-branch:'+(branch.color||(ELDORIA_SKILL_CATALOG.warrior&&ELDORIA_SKILL_CATALOG.warrior.color)||'#d8c9a8')+'"><header><div class="wsb-branch-no">'+String(ELDORIA_SKILL_CATALOG.warrior.branches.indexOf(branch)+1).padStart(2,'0')+'</div><div><b>'+esc(branch.n)+'</b><small>'+esc(branch.d)+'</small></div><span>'+learned+' / '+branchSkills.length+'</span></header><div class="wsb-card-list">'+branchSkills.map(x=>warriorSkillCardHTML(x,sel)).join('')+'</div></section>';
  }
  h+='</div><div class="wsb-right">'+(sel?warriorSkillDetailHTML(sel):'<div class="wsb-empty">Bir teknik seç.</div>')+'</div></section></div>';
  return h;
 }
 function warriorSkillDetailHTML(s){
  const p=G.p,r=Math.max(0,p.sk[s.id]||0),on=(p.load||[]).includes(s.id),branch=warriorCatalogBranch(s),color=(EL[s.el]&&s.pow?EL[s.el].c:branch.color)||(ELDORIA_SKILL_CATALOG.warrior&&ELDORIA_SKILL_CATALOG.warrior.color)||'#d8c9a8',pending=p.skm&&p.skm[s.id]&&p.skm[s.id].pendingRank;
  let h='<article class="wsb-detail" style="--wsb-accent:'+color+'"><div class="wsb-detail-head">'+icoHTML(skillIcon(s,CLS[p.cls].style),72)+'<div><small>'+esc(branch.n)+' · '+warriorSkillRoleLabel(s)+'</small><h3>'+esc(s.n)+'</h3><p>'+esc(s.d||'')+'</p></div>'+(on?'<em class="on">Kuşanıldı</em>':'<em>'+(r?'Hazır değil':'Kilitli')+'</em>')+'</div>';
  h+='<div class="wsb-detail-tags"><span>'+skType(s)+'</span><span>'+(s.el==='phys'?'Fiziksel':EL[s.el]?EL[s.el].n:'Destek')+'</span><span>'+warriorSkillComboHint(s)+'</span></div>';
  h+=warriorSkillStatsHTML(s,r||1);
  h+='<div class="wsb-detail-desc"><h5>Savaş Özeti</h5><p>'+skDesc(s,r||1)+'</p></div>';
  const family=(s._eldoria&&s._eldoria.family)||branch.family||branch.n;
  const related=classSkills(p).filter(x=>x.id!==s.id&&x._eldoria&&((x._eldoria.branch===s._eldoria.branch)||x._eldoria.family===family)).slice(0,4);
  h+='<div class="wsb-detail-block"><h5>Taktik Rolü</h5>'+warriorSkillFlowHTML(s)+'</div>';
  h+='<div class="wsb-detail-block"><h5>Gelişim Çizgisi</h5>'+(pending?'<p class="gold">Bu teknik için K'+pending+' seçimi bekleniyor.</p>':'<p>K1, K3 ve Final eşiklerinde yeni alt kademe seçersin.</p>')+warriorTripodHTML(s)+'</div>';
  if(related.length)h+='<div class="wsb-detail-block"><h5>Kombo Yoldaşları</h5><div class="wsb-related">'+related.map(x=>'<button type="button" class="wsb-related-item" data-act="sksel:'+x.id+'" data-wsb-skill="'+x.id+'"><b>'+esc(x.n)+'</b><small>'+warriorSkillRoleLabel(x)+'</small></button>').join('')+'</div></div>';
  h+='<div class="wsb-detail-actions">'+(r&&s.lv<=p.lvl?'<button class="btn '+(on?'':'gold')+'" data-act="ldo:'+s.id+'">'+(on?'Kuşanmayı Bırak':'Dizilime Ekle')+'</button>':'<span class="mt">'+(r?'Seviye '+s.lv+' gerekli':'Yetenek Ağacı\'ndan açılır (Sv '+s.lv+') <button class="btn sm" data-act="sktab:tal">Ağaca git</button>')+'</span>')+'</div></article>';
  return h;
 }
 const oldSkillBookHTML=skBookHTML,oldSkillDetailHTML=skDetailHTML,oldWarriorBookAct=act;
 skBookHTML=function(){if(G.p&&G.p.cls==='warrior')return warriorSkillBookHTML();return oldSkillBookHTML.apply(this,arguments)};
 skDetailHTML=function(s){if(G.p&&G.p.cls==='warrior'&&s&&s.cls==='warrior')return warriorSkillDetailHTML(s);return oldSkillDetailHTML.apply(this,arguments)};
 function warriorRememberBookScroll(){
  const body=$('skBody'),left=body&&body.querySelector('.wsb-left'),shell=body&&body.querySelector('.wsb-shell');
  G._wsbScroll={left:left?left.scrollTop:0,shell:shell?shell.scrollTop:0};
 }
 act=function(a){const [k,v]=String(a||'').split(':');if(G.p&&G.p.cls==='warrior'){if(k==='sksel'||k==='skf'||k==='sktab')warriorRememberBookScroll();if(k==='sksel'){G.skSel=v;renderSkills();return}if(k==='skf'){G.skF=v;renderSkills();return}if(k==='sktab'){G.skTab=v;renderSkills();return}}return oldWarriorBookAct.apply(this,arguments)};

 /* Kayıt yüklenince eski otomatik kademeleri sil; yeni sistemde rank = harcanan puan. */
 if(G.p&&G.p.cls==='warrior')t9Ensure(G.p);
})();


