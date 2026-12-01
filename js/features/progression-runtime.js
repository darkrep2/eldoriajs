/* Eldoria progression, professions and late adjustments.
   Classic global scripts concatenated in their original execution order.
   Do not reorder sections or add a top-level strict directive. */

/* =======================================================================
   MODULE: js/features/skills/warrior-talent-rules.js
   ======================================================================= */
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

/* =======================================================================
   MODULE: js/features/player/save-and-progression-patches.js
   ======================================================================= */
/* ==== Eldoria 7.5: kalıcı etkiler, bölge görevleri, ganimet ve ekonomi ==== */

/* ---------- 1) KALICI ETKİLER: ölüm cezası gerçek zamanla akar ---------- */
if(!SAVEF.includes('deathUntil'))SAVEF.push('deathUntil','deathCount');
const deathActive18=p=>!!(p&&p.deathUntil>Date.now());
const deathLeft18=p=>deathActive18(p)?Math.max(0,Math.ceil((p.deathUntil-Date.now())/1000)):0;

{
 const _restore=restorePlayer;
 restorePlayer=function(o){
  const p=_restore.apply(this,arguments);
  // Eski oturum biçiminden kalan süre varsa gerçek zamanlı sona erişe çevir.
  if(!p.deathUntil&&p.deathT){
   const left=Math.max(0,p.deathT-(p.play||0));
   if(left)p.deathUntil=Date.now()+left*1000;
   delete p.deathT;
  }
  if(p.deathUntil&&p.deathUntil<=Date.now())p.deathUntil=0;
  recalc(p);
  return p;
 };
}
{
 const _respawn=respawn;
 respawn=function(){
  const p=G.p,r=_respawn.apply(this,arguments);
  if(p&&p.deathT){
   const left=Math.max(1,p.deathT-(p.play||0));
   p.deathUntil=Date.now()+left*1000;
   delete p.deathT;
   recalc(p);
   saveGame();
  }
  return r;
 };
}
{
 const _recalc=recalc;
 recalc=function(p){
  const r=_recalc.apply(this,arguments);
  if(p&&p.deathUntil){
   if(p.deathUntil>Date.now()){
    p.atk=Math.round(p.atk*.8);
    p.def=Math.round(p.def*.8);
   }else p.deathUntil=0;
  }
  return r;
 };
}
{
 const _list=mapBuffList;
 mapBuffList=function(){
  const L=_list.apply(this,arguments),p=G.p,left=deathLeft18(p);
  if(left)L.unshift({ic:'☠',c:'#ff6b62',n:'Dirilme Hastalığı',v:'-%20 saldırı ve savunma',t:left,src:'Yenilgi · gerçek zamanlı'});
  return L;
 };
}
setInterval(()=>{
 try{
  const p=G.p;
  if(p&&p.deathUntil&&p.deathUntil<=Date.now()){
   p.deathUntil=0;recalc(p);saveGame();if(G.scene==='play')toast('Dirilme Hastalığı geçti.');
  }
 }catch(e){console.warn('[death timer]',e)}
},1000);

// Harita yemekleri, sunak etkileri ve içecekler bölge değişiminde korunur.
// Etki uygulandığı anda kaydet; mevcut süreler oyun içi zamanda azalmaya devam eder.
{
 const _mb=mapBuff;
 mapBuff=function(){const r=_mb.apply(this,arguments);saveGame();return r};
}
{
 const _ss=slotSet;
 slotSet=function(){const r=_ss.apply(this,arguments);saveGame();return r};
}

/* ---------- 2) WOW TARZI KAYNAK ÇUBUĞU ---------- */
{
 const _hud=updHUD;
 updHUD=function(){
  const r=_hud.apply(this,arguments);
  try{
   const p=G.p,C=p&&CLS[p.cls],bar=$('mpf')&&$('mpf').parentElement;
   if(bar&&C){
    bar.classList.remove('rage','energy');
    if(C.res==='Öfke'||C.res==='Kan')bar.classList.add('rage');
    else if(C.res==='Enerji')bar.classList.add('energy');
   }
  }catch(e){}
  return r;
 };
}

/* ---------- 3) NADİRLİK: üst kademeler seviye kapılı ---------- */
// 0 Sıradan, 1 Kaliteli, 2 Nadir, 3 Destansı/Çok Nadir, 4 Efsanevi, 5 Mitik.
rarCap=function(ilvl,rar){
 ilvl=Math.max(1,Math.round(ilvl||1));rar=Math.max(0,Math.min(5,Math.round(rar||0)));
 if(ilvl<20)rar=Math.min(rar,2);
 else if(ilvl<45)rar=Math.min(rar,3);
 else if(ilvl<75)rar=Math.min(rar,4);
 return rar;
};
Object.assign(DROPT,{
 norm:[84,14,1.8,.2,0,0],
 elite:[0,65,30,4.5,.5,0],
 rare:[0,8,62,27,3,0],
 fb:[0,15,60,22,3,0],
 boss:[0,10,58,27,5,0],
 gob:[0,20,55,22,3,0],
 mimic:[0,55,35,9,1,0],
 wb:[0,0,15,55,25,5]
});
{
 const _gen=genItem;
 genItem=function(ilvl,rar,slot,cls,opt){
  const capped=rarCap(ilvl,rar);
  return _gen.call(this,ilvl,capped,slot,cls,opt);
 };
}
// Nadir yaratıklar çok seyrek görünür; karşılığında bir adet iyi, seviyeye uygun ganimet bırakır.
{
 const _rare=spawnRare;
 spawnRare=function(){
  if(Math.random()>.75)return;
  return _rare.apply(this,arguments);
 };
}

/* ---------- 4) MAĞAZA / TAMİR / SATIŞ EKONOMİSİ ---------- */
genShop=function(){
 const Zn=G.Z,p=G.p,lv=cl(p.lvl,Zn.lv[0],Zn.lv[1]+2);
 G.shop=[];
 const slots=['weapon','offhand','helm','chest','legs','boots','gloves','ring','amulet','weapon','chest','ring'];
 for(let i=0;i<slots.length;i++){
  const rar=rollW([58,32,9,1,0,0]);
  const it=genItem(cl(lv+ri(-1,1),1,110),rar,slots[i],p.cls);
  it.price=Math.round(it.value*(it.rar>=3?6.5:5));
  G.shop.push(it);
 }
};

/* ---------- 5) GÖREV ZİNCİRLERİ: aynı şablon arka arkaya dönmesin ---------- */
const QUEST_ARCS18=[
 {ev:'night',n:5,t:'Gece Devriyesi',d:z=>z+' karanlığa gömülünce tehlike büyüyor. Gece ortaya çıkan beş yaratığı durdur.'},
 {ev:'gather',n:6,t:'Sınır İkmali',d:z=>'Kampın erzakı azaldı. '+z+' çevresinden altı kez kaynak topla.'},
 {kind:'chest',n:3,t:'Kayıp Erzak Sandıkları',d:z=>'Eski keşif birliğinin '+z+' içinde bıraktığı üç sandığı bulup aç.'},
 {ev:'craft',n:2,t:'Usta Eli Değmeli',d:z=>'Birliğin ekipmanı yıprandı. '+z+' kampında iki eşya üret.'},
 {ev:'cook',n:2,t:'Birlik İçin Sıcak Yemek',d:z=>'Yol yorgunu muhafızlara destek ol. '+z+' ocağında iki yemek pişir.'},
 {ev:'caravan',n:1,t:'Güvenli Ticaret Yolu',d:z=>z+' yollarındaki ticaret kesildi. Bir kervanı hedefine sağ salim ulaştır.'},
 {ev:'vista',n:2,t:'Haritacıların İsteği',d:z=>'Haritacılar '+z+' için yeni işaretler bekliyor. İki manzara noktasını keşfet.'},
 {ev:'fish',n:3,t:'Suların Bereketi',d:z=>z+' sularından üç balık yakala; kampın erzakına katkı sağla.'}
];
const questArcApply18=(q,a,z)=>{
 if(!q||!a)return;
 delete q.en;delete q.mat;delete q.chance;delete q.ev;delete q.kind;
 q.t=z+' · '+a.t;q.tx=a.d(z);
 if(a.kind){q.kind=a.kind;q.n=a.n}
 else{q.kind='ev';q.ev=a.ev;q.n=a.n}
};
ZONES.forEach((Zn,zi)=>{
 const z=Zn.name,wat=THM[Zn.theme]&&['water','ice','swamp'].includes(THM[Zn.theme].wat);
 const ids=['m2','m4','m5'];
 ids.forEach((suffix,j)=>{
  const q=QS['q'+zi+'_'+suffix];let a=QUEST_ARCS18[(zi*3+j*2)%QUEST_ARCS18.length];
  if(a.ev==='fish'&&!wat)a=QUEST_ARCS18[1];
  questArcApply18(q,a,z);
 });
 const names=['İlk İz','Kıtlık Kanıtı','Seçkin Tehdit','Hazırlık Hattı','Son Engel','Bölge Efendisi'];
 ['m0','m1','m3','m4','m5','m6'].forEach((s,i)=>{
  const q=QS['q'+zi+'_'+s];if(q&&s!=='m4'&&s!=='m5')q.t=z+' · '+names[i];
 });
 // Yan görevler de günlükte birbirinden ayırt edilsin; hedefleri değiştirmeden yerel bağlam ekle.
 for(let i=0;i<6;i++){const q=QS['q'+zi+'_s'+i];if(q)q.t=z+' · '+q.t}
});

// Görevlerdeki elit/gece hedefleri, ilgili düşman gerçekten yenildiğinde ilerler.
{
 const _drops=rollDrops;
 rollDrops=function(f){
  try{
   if(f&&f.elite)qEv('elite',1);
   if(f&&isNight&&isNight())qEv('night',1);
  }catch(e){}
  return _drops.apply(this,arguments);
 };
}


/* ==== v7.6: başlangıç ilerlemesi, ölüm cezası ve kaynak renkleri ==== */
if(!SAVEF.includes('deathResetAt'))SAVEF.push('deathResetAt');

// Ölüm cezası: 30/45/60 sn; 10 dakika ölmeden kalınca seri tamamen sıfırlanır.
{
 const _respawn76=respawn;
 respawn=function(){
  const p=G.p,now=Date.now();
  if(p&&p.deathResetAt&&now>=p.deathResetAt){p.deathCount=0;p.deathResetAt=0}
  const count=Math.min(2,Math.max(0,p&&p.deathCount||0));
  const dur=[30,45,60][count];
  const r=_respawn76.apply(this,arguments);
  if(p){
   p.deathT=0;
   p.deathCount=count+1;
   p.deathUntil=Date.now()+dur*1000;
   p.deathResetAt=Date.now()+10*60*1000;
   recalc(p);saveGame();
   banner('☠ Dirilme Hastalığı',dur+' saniye · -%20 saldırı ve savunma');
  }
  return r;
 };
}
{
 const _restore76=restorePlayer;
 restorePlayer=function(o){
  const p=_restore76.apply(this,arguments),now=Date.now();
  p.deathT=0;
  if(p.deathResetAt&&now>=p.deathResetAt){p.deathCount=0;p.deathResetAt=0}
  if(p.deathUntil&&p.deathUntil<=now)p.deathUntil=0;
  recalc(p);return p;
 };
}
setInterval(()=>{
 try{
  const p=G.p;if(!p)return;let changed=false;
  if(p.deathUntil&&p.deathUntil<=Date.now()){p.deathUntil=0;recalc(p);toast('Dirilme Hastalığı geçti.');changed=true}
  if(p.deathResetAt&&p.deathResetAt<=Date.now()){p.deathResetAt=0;p.deathCount=0;changed=true}
  if(changed)saveGame();
 }catch(e){console.warn('[death reset]',e)}
},1000);

// Normal yaratık XP'si en az 12; seviye ilerledikçe bölge seviyesine göre artar.
xpFor=function(d,L,elite,pl){
 const base=need(Math.max(1,L))/36*(d&&d.xp||1);
 let x=base*(elite?2.2:1)*(d&&d.rare?6:1)*(d&&d.fb?8:1)*(d&&d.boss?2.5:1);
 const diff=(pl||G.p&&G.p.lvl||L)-L;
 if(diff>5)x*=Math.max(.1,1-(diff-5)*.15);
 const floorXP=diff>5?1:(d&&(d.boss||d.fb)?60:12);
 return Math.max(floorXP,Math.round(x));
};

// Ana görevler oyuncuyu ilk bölgenin başında geliştirmeli; yan görevler daha küçük ama anlamlı ödül verir.
ZONES.forEach((Zn,zi)=>{
 for(let i=0;i<=5;i++){
  const q=QS['q'+zi+'_m'+i];if(q)q.xpf=Math.max(q.xpf||0,.65);
 }
 const boss=QS['q'+zi+'_m6'];if(boss)boss.xpf=Math.max(boss.xpf||0,1.1);
 for(let i=0;i<6;i++){
  const q=QS['q'+zi+'_s'+i];if(q)q.xpf=Math.max(q.xpf||0,.4);
 }
});
if(QS.q0_m0)QS.q0_m0.xpf=0.7;

// Öfke/enerji renklerini CSS seçicisine bırakma: dolum elemanına doğrudan uygula.
{
 const _hud76=updHUD;
 updHUD=function(){
  const r=_hud76.apply(this,arguments);
  const p=G.p,C=p&&CLS[p.cls],fill=$('mpf'),bar=fill&&fill.parentElement;
  if(fill&&bar&&C){
   bar.classList.remove('rage','energy');
   let gradient='linear-gradient(180deg,#9bcaff 0%,#347bd8 52%,#17427f 100%)';
   if(C.res==='Öfke'||C.res==='Kan'){
    bar.classList.add('rage');
    gradient='linear-gradient(180deg,#ff9a86 0%,#e33135 52%,#8e171e 100%)';
   }else if(C.res==='Enerji'){
    bar.classList.add('energy');
    gradient='linear-gradient(180deg,#fff18a 0%,#e9b92e 52%,#9a6712 100%)';
   }
   fill.style.setProperty('background',gradient,'important');
  }
  return r;
 };
}

// Yeşilvadi'de kampa yakın yaratıklar ağırlıklı olarak 1-2. seviyede olur.
{
 const _mapEnemy76=makeMapEnemy;
 makeMapEnemy=function(type,x,y,lvl,elite){
  const d=EN[type],Zn=G.Z;
  if(G.zi===0&&d&&!d.boss&&!d.fb&&!d.rare&&!d.evt&&!d.mimic){
   const far=Math.hypot(G.W.boss.x-G.W.camp.x,G.W.boss.y-G.W.camp.y)||1;
   const t=Math.hypot(x-G.W.camp.x,y-G.W.camp.y)/far;
   let w,levels;
   if(t<.55){levels=[1,2,3,4];w=[70,20,8,2]}
   else if(t<.82){levels=[1,2,3,4,5];w=[40,30,18,9,3]}
   else{levels=[1,2,3,4,5,6,7];w=[10,20,24,20,14,8,4]}
   lvl=levels[rollW(w)];
  }
  return _mapEnemy76.call(this,type,x,y,lvl,elite);
 };
}
{
 const _aggro76=aggroR;
 aggroR=function(e,p){
  const r=_aggro76.apply(this,arguments);
  return G.zi===0&&!e.boss&&!e.d.rare?r*.82:r;
 };
}

{
 const _party76=buildPartyCards;
 buildPartyCards=function(){
  const r=_party76.apply(this,arguments);
  try{
   (G.bt&&G.bt.heroes||[]).forEach((u,i)=>{
    const bar=document.querySelector('#hc'+i+' .bar.mp'),fill=bar&&bar.querySelector('i');
    if(!fill)return;
    if(u.res_n==='Öfke'||u.res_n==='Kan')fill.style.setProperty('background','linear-gradient(180deg,#ff9a86 0%,#e33135 52%,#8e171e 100%)','important');
    else if(u.res_n==='Enerji')fill.style.setProperty('background','linear-gradient(180deg,#fff18a 0%,#e9b92e 52%,#9a6712 100%)','important');
   });
  }catch(e){}
  return r;
 };
}


// Önceki düşük XP ayarıyla ilk ana görevi bitirmiş kayıtları 2. seviyeye telafi et.
{
 const _startGame76=startGame;
 startGame=async function(slot){
  const r=await _startGame76.apply(this,arguments);
  const p=G.p;
  if(p&&p.lvl===1&&p.qdone&&p.qdone.includes('q0_m0')){
   addXp(Math.max(1,need(1)-p.xp));
   saveGame();
   toast('Denge güncellemesi: ilk görev XP telafisi uygulandı.');
  }
  return r;
 };
}

/* =======================================================================
   MODULE: js/features/professions/profession-crafting.js
   ======================================================================= */
/* Eldoria 19.0 — meslek ilerlemesi, kaynak katmanları ve atölye arayüzü */
(()=>{
 const tierNames={
  ore:['Bakır Cevheri','Demir Cevheri','Gümüş Cevheri','Altın Cevheri','Mithril Cevheri','Adamantit Cevheri','Yıldız Demiri'],
  herb:['Gümüşyaprak','Kanotu','Ay Çiçeği','Ejder Otu','Ruh Çiçeği','Güneş Çiçeği','Dünya Özü'],
  wood:['Meşe Kütüğü','Kara Çam','Gümüş Huş','Kadim Kök','Dünya Ağacı Dalı','Ay Ağacı Odunu','Yıldız Ağacı Kerestesi']
 };
 Object.keys(tierNames).forEach(k=>{NODEK[k].mats=tierNames[k]});
 const zoneTier19=()=>Math.min(7,1+Math.floor((G.zi||0)/2));
 const oldSpawnNodes=spawnNodes;
 spawnNodes=function(){oldSpawnNodes.apply(this,arguments);for(const n of G.nodes||[])n.tier=Math.min(7,zoneTier19()+(G.zi>=2&&Math.random()<.14?1:0))};
 // Meslekler seviye başına daha sık ilerler; toplama, balıkçılık ve üretim aynı XP eğrisini kullanır.
 profXp=function(k,n,label){
  const P=profGet(k),gain=Math.max(2,Math.round((Number(n)||1)*1.5+3));
  P.xp=(P.xp||0)+gain;let up=false;
  while(P.lv<50&&P.xp>=8+P.lv*7){P.xp-=8+P.lv*7;P.lv++;up=true}
  if(up){toast((label||PROFN[k]||k)+' seviye '+P.lv+'!',true);sfx('n/virix/Item2A',.45)}
 };
 // Yeni kaynaklar yalnızca daha ileri bölgelerde görünür; eski bölgeler bakır/başlangıç otu/odun üretir.
 const oldNodeDraw=drawNode;
 drawNode=function(c,n,hv){oldNodeDraw.apply(this,arguments);if(n&&n.cd<=0&&n.tier>=3){c.save();c.globalAlpha=.8;c.fillStyle=['','#c98b45','#b8c1d1','#f2c85d','#72d7ee','#8e77e8','#d5e6ff','#fff0a5'][n.tier];c.beginPath();c.arc(n.x+18,n.y-42,3+n.tier*.25,0,TAU);c.fill();c.restore()}};
 // İkinci sınıf becerisi ilk seviyede kullanılabilir: başlangıç döngüsü daha dolu hissedilir.
 for(const id of ['w2','r2','g2','l2','k2','d2'])if(SKX[id])SKX[id].lv=1;
 // Eski tarifleri yeni kaynak kademelerine bağla.
 const setNeed=(id,m)=>{const r=RCP.find(x=>x[0]===id);if(r)r[4]=m};
 setNeed('a6',{'Ay Çiçeği':2,'Kara Çam':1});
 setNeed('a7',{'Ejder Otu':1,'Güneş Çiçeği':2});
 setNeed('a8',{'Ejder Otu':1,'Güneş Çiçeği':1});
 setNeed('a9',{'Dünya Özü':2,'Ruh Çiçeği':1});
 setNeed('s2',{'Mithril Cevheri':3});
 setNeed('s3',{'Adamantit Cevheri':3,'Kadim Kök':1});
 setNeed('s4',{'Demir Cevheri':2,'Ay Çiçeği':2});
 setNeed('j2',{'Gümüş Cevheri':3});
 setNeed('j3',{'Adamantit Cevheri':3,'Yıldız Demiri':1});
 setNeed('j4',{'Yıldız Demiri':4,'Ay Ağacı Odunu':2});
 // Simya: seviye ilerledikçe farklı bölgelerin otlarıyla güçlü ve amaca yönelik iksirler.
 const addR=(id,name,job,lv,mats,gold,fn,desc)=>RCP.push([id,name,job,lv,mats,gold,fn,desc]);
 addR('a10','Çelik Deri İksiri','alch',24,{'Gümüş Huş':2,'Gümüşyaprak':2},260,p=>mapBuff('def',.28,1500,'Çelik Deri İksiri'),'25 dk · Savunma +%28');
 addR('a11','Fırtına İksiri','alch',32,{'Ejder Otu':2,'Altın Cevheri':1},420,p=>mapBuff('atk',.3,1500,'Fırtına İksiri'),'25 dk · Saldırı +%30');
 addR('a12','Yıldız Özü','alch',40,{'Ruh Çiçeği':2,'Mithril Cevheri':1},700,p=>mapBuff('xp',.35,1800,'Yıldız Özü'),'30 dk · TP +%35');
 addR('a13','Kadim Yaşam İksiri','alch',56,{'Dünya Özü':2,'Yıldız Ağacı Kerestesi':1},1100,p=>{p.pot.elixir++;mapBuff('def',.2,1800,'Kadim Yaşam İksiri')},'Bir takım yenileme iksiri ve 30 dk +%20 can');
 addR('a14','Ejder Kanı','alch',58,{'Dünya Özü':3,'Yıldız Demiri':1},1800,p=>mapBuff('atk',.42,2100,'Ejder Kanı'),'35 dk · Saldırı +%42');
 // Demircilik: yalnızca taş değil, ilerleyen kademelerde kalıcı/işlevsel zanaat ürünleri.
 addR('s5','Gümüş Güçlendirme Taşı ×8','smith',24,{'Gümüş Cevheri':4,'Gümüş Huş':1},240,p=>addMat('Güçlendirme Taşı',8),'8 Güçlendirme Taşı');
 addR('s6','Altın Güçlendirme Taşı ×12','smith',32,{'Altın Cevheri':4,'Kadim Kök':2},520,p=>addMat('Güçlendirme Taşı',12),'12 Güçlendirme Taşı');
 addR('s7','Mithril Koruma Mührü','smith',40,{'Mithril Cevheri':4,'Dünya Ağacı Dalı':2},900,p=>addMat('Koruma Tılsımı',2),'2 Koruma Tılsımı');
 addR('s8','Yıldız Dövmesi Tozu ×3','smith',56,{'Yıldız Demiri':3,'Ay Ağacı Odunu':2},1500,p=>addMat('Şans Tozu',3),'3 Şans Tozu');
 // Mücevhercilik: gerçek gem kademeleri, yeni madenlerle açılır.
 addR('j5','Gümüş Kakmalı Mücevher','jewel',24,{'Gümüş Cevheri':3,'Gümüş Huş':1},260,p=>{const t=pick(Object.keys(GEMT));addMat(gemName(t,2),2)},'2 adet kaliteli mücevher');
 addR('j6','Altın Yontu Mücevheri','jewel',32,{'Altın Cevheri':3,'Ay Çiçeği':2},520,p=>{const t=pick(Object.keys(GEMT));addMat(gemName(t,3),1)},'Kusursuz mücevher');
 addR('j7','Mithril Prizma','jewel',40,{'Mithril Cevheri':3,'Ruh Çiçeği':2},900,p=>{const t=pick(Object.keys(GEMT));addMat(gemName(t,3),2)},'2 adet kusursuz mücevher');
 addR('j8','Yıldız Kalbi','jewel',56,{'Yıldız Demiri':3,'Dünya Özü':2},1600,p=>{const t=pick(Object.keys(GEMT));addMat(gemName(t,4),1)},'Kraliyet mücevheri');
 // Odunculuk artık yalnızca olta ve sap üretmez: kamp ekipmanı, avcı malzemesi ve üst seviye yardımcılar.
 const woodRecipe=(id,n,lv,m,g,d,fx)=>WOODR.push({id,n,t:Math.min(7,Math.max(1,Math.ceil(lv/8))),lv,m,g,d,ok:()=>true,need:()=>true,fx});
 woodRecipe('camp2','Gezgin Kamp Seti',10,{'Kara Çam':4,'Demir Cevheri':2},90,'20 dk · TP +%18 ve savunma +%8',p=>mapBuff('xp',.18,1200,'Gezgin Kamp Seti'));
 woodRecipe('hunterkit','Avcı Donanımı',24,{'Gümüş Huş':5,'Gümüş Cevheri':2,'Kanotu':2},220,'20 dk · Altın +%25 ve saldırı +%10',p=>{mapBuff('gold',.25,1200,'Avcı Donanımı')});
 woodRecipe('wayfarer','Yolcu Erzak Sandığı',32,{'Kadim Kök':5,'Ay Çiçeği':2,'Av Eti':2},420,'Can ve kaynakları yeniler · 25 dk +%15 TP',p=>{p.hp=p.maxHp;p.mp=p.maxMp;mapBuff('xp',.15,1500,'Yolcu Erzak Sandığı')});
 woodRecipe('mooncamp','Ayışığı Kampı',40,{'Dünya Ağacı Dalı':4,'Mithril Cevheri':2,'Ruh Çiçeği':2},780,'30 dk · Saldırı +%20, savunma +%15',p=>{mapBuff('atk',.2,1800,'Ayışığı Kampı')});
 woodRecipe('starcache','Yıldız Ağacı Sandığı',56,{'Yıldız Ağacı Kerestesi':5,'Yıldız Demiri':1,'Dünya Özü':2},1400,'35 dk · TP +%25 ve altın +%25',p=>mapBuff('xp',.25,2100,'Yıldız Ağacı Sandığı'));
 // Üst seviye pişirme: et ve balık kademeleri karakter gelişimine eşlik eder.
 MEAT.push('Gümüşpençe Eti','Yıldız Ejder Eti');
 COOKR.push(
  ['Gümüşpençe Şiş',48,{'Gümüşpençe Eti':2,'Gümüşyaprak':2},null,260,p=>mapBuff('atk',.25,1500,'Gümüşpençe Şiş'),'25 dk · Saldırı +%25'],
  ['Mithril Balık Güveci',40,{'Mithril Cevheri':1,'Kanotu':2},[2,4,2],480,p=>{p.hp=p.maxHp;p.mp=p.maxMp;mapBuff('def',.25,1800,'Mithril Balık Güveci')},'Can/kaynak yeniler · 30 dk +%25 savunma'],
  ['Yıldız Ejder Ziyafeti',56,{'Yıldız Ejder Eti':2,'Dünya Özü':1},[3,4,2],1200,p=>mapBuff('xp',.4,2100,'Yıldız Ejder Ziyafeti'),'35 dk · TP +%40']
 );
 // 5. kademeden sonra da et düşüşü sürsün.
 const oldDrops19=rollDrops;
 rollDrops=function(f){const r=oldDrops19.apply(this,arguments);try{if(f&&!f.added&&f.d&&!G.rift&&nodeTier()>=6){const vk=voxKind(f);if(['beast','boar','dragon','troll'].includes(vk)&&Math.random()<(f.boss?.8:f.elite?.35:.16)){const nm=MEAT[zoneTier19()-1]||MEAT[MEAT.length-1];addMat(nm,f.boss?2:1)}}}catch(e){}return r};
 PROFN.ore='Madencilik';PROFN.herb='Bitkicilik';PROFN.wood='Odunculuk';PROFN.fish='Balıkçılık';PROFN.cook='Aşçılık';PROFN.alch='Simya';PROFN.smith='Demircilik';PROFN.jewel='Mücevhercilik';
 const jobTabs=[['alch','⚗ Simya'],['smith','⚒ Demircilik'],['forge','⚔ Eşya Döv'],['jewel','◆ Mücevher'],['wood','🪵 Odunculuk'],['cook','🍲 Aşçılık']];
 const profKeys=['ore','herb','wood','fish','cook','alch','smith','jewel'];
 const escP=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 function profHeader(){
  let h='<div class="prof19-head"><div><small>ZANAATKÂR DEFTERİ</small><h2>Meslekler ve Atölyeler</h2><p>Topla, işle, ustalaş. Her bölge yeni kaynak ve tarifler getirir.</p></div><div class="prof19-badge">✦ Ustalık Yolu</div></div><div class="prof19-skills">';
  for(const k of profKeys){const P=profGet(k),need=8+P.lv*7,pct=Math.min(100,P.xp/need*100);h+='<div class="prof19-skill"><div class="prof19-skilltop"><b>'+PROFN[k]+'</b><strong>Sv. '+P.lv+'</strong></div><div class="prof19-track"><i style="width:'+pct+'%"></i></div><small>'+Math.floor(P.xp)+' / '+need+' XP</small></div>'}
  return h+'</div>';
 }
 function matLine(mats){return Object.entries(mats||{}).map(([m,n])=>{let have=G.p.mats[m]||0;if(m.startsWith('Balık · ')){const ix=FRAR.findIndex(x=>m.includes(x));if(ix>=0)have=fishHave(G.p,ix,m.includes('+')?4:ix)}return '<span class="'+(have>=n?'ok':'dn')+'">'+n+' × '+escP(m)+' <i>('+have+')</i></span>'}).join('')}
 function recipeCard(name,desc,lv,mats,gold,action,can,locked){
  return '<article class="prof19-card'+(can?' ready':'')+'"><div class="prof19-cardtop"><div><small>GEREKLİ MESLEK SEVİYESİ · '+lv+'</small><h3>'+escP(name)+'</h3></div><span class="prof19-mark">✧</span></div><p>'+escP(desc||'Atölye tarifi')+'</p><div class="prof19-cost">'+matLine(mats)+'<span class="gold">◈ '+fmtN(gold)+' altın</span></div><div class="prof19-cardfoot">'+(locked?'<em>Seviye '+lv+' olduğunda açılır</em>':'<button class="btn sm '+(can?'gold':'')+'" data-act="'+action+'"'+(can?'':' disabled')+'>Üret</button>')+'</div></article>';
 }
 craftHTML=function(){
  const p=G.p,tab=G.crTab||'alch';let h=profHeader()+'<nav class="prof19-tabs">';
  for(const [k,n] of jobTabs)h+='<button class="tab'+(tab===k?' on':'')+'" data-act="crtab:'+k+'">'+n+'</button>';
  h+='</nav><section class="prof19-content">';
  if(tab==='forge'){
   const P=profGet('smith');h+='<div class="prof19-intro"><b>Demirci Ocağı</b><span>Silah ve zırh üretimi · Eşya seviyesi '+craftIlvl()+'</span></div><div class="prof19-grid">';
   for(let t=1;t<=7;t++){const ore=NODEK.ore.mats[t-1],wd=NODEK.wood.mats[t-1],m={[ore]:4,[wd]:2},can=P.lv>=(t-1)*8&&p.gold>=forgeCost(t)&&Object.entries(m).every(([x,n])=>(p.mats[x]||0)>=n);
    h+=recipeCard(['Bakır','Demir','Gümüş','Altın','Mithril','Adamantit','Yıldız'][t-1]+' İşçiliği','Kademe '+t+' · Seviye yükseldikçe daha yüksek nadirlik şansı', (t-1)*8,m,forgeCost(t),'forge:'+t+':weapon',can,P.lv<(t-1)*8);
    h+='<div class="prof19-slots">'+['weapon','offhand','helm','chest','legs','boots','gloves','ring','amulet'].map(s=>'<button class="btn sm" data-act="forge:'+t+':'+s+'"'+(can?'':' disabled')+'>'+SLOTN[s]+'</button>').join('')+'</div>';
   }h+='</div>';
  }else if(tab==='wood'){
   const P=profGet('wood');h+='<div class="prof19-intro"><b>Marangoz Atölyesi</b><span>Olta, toplama aletleri, kamp ekipmanı ve seyahat malzemeleri</span></div><div class="prof19-grid">';
   for(let i=0;i<WOODR.length;i++){const R=WOODR[i];if(!R.ok(p)||!R.need(p))continue;const can=P.lv>=R.lv&&p.gold>=R.g&&Object.entries(R.m).every(([m,n])=>(p.mats[m]||0)>=n);
    h+=recipeCard(R.n,R.d,R.lv,R.m,R.g,'woodc:'+R.id,can,P.lv<R.lv)}
   h+='</div>';
  }else if(tab==='cook'){
   const P=profGet('cook');h+='<div class="prof19-intro"><b>Aşçı Ocağı</b><span>Balık ve av etini uzun süreli karakter güçlendirmelerine dönüştür</span></div><div class="prof19-grid">';
   COOKR.forEach((R,i)=>{const can=cookOk(p,R),need=Object.assign({},R[2]);if(R[3])need[(R[3][0]===R[3][1]?'Balık · '+FRAR[R[3][0]]:'Balık · '+FRAR[R[3][0]]+'+')]=R[3][2];h+=recipeCard(R[0],R[6],R[1],need,R[4],'cook:'+i,can,P.lv<R[1])});
   h+='</div>';
  }else{
   const key=tab==='smith'?'smith':tab,L=RCP.filter(r=>r[2]===key),P=profGet(key);
   h+='<div class="prof19-intro"><b>'+({alch:'Simya Laboratuvarı',smith:'Demirci Tezgâhı',jewel:'Mücevher Tezgâhı'}[tab]||'Atölye')+'</b><span>Meslek seviyesi yükseldikçe yeni tarifler açılır</span></div><div class="prof19-grid">';
   for(const R of L){const can=P.lv>=R[3]&&p.gold>=R[5]&&Object.entries(R[4]).every(([m,n])=>(p.mats[m]||0)>=n);h+=recipeCard(R[1],R[7],R[3],R[4],R[5],'craft:'+R[0],can,P.lv<R[3])}
   h+='</div>';
  }
  h+='</section><p class="prof19-foot">Kaynak kademeleri bölge ilerlemesine bağlıdır: Yeşilvadi bakır ve temel bitkilerle başlar; sonraki bölgeler demir, gümüş, altın ve daha nadir özler sunar.</p>';
  return h;
 };
})();

/* =======================================================================
   MODULE: js/features/quests/reward-adjustments.js
   ======================================================================= */
/* Eldoria 7.7 — görev ödülü dengesi ve ölüm bildirimi */
(()=>{
 const _banner20=banner;
 banner=function(title,sub){
  if(String(title||'').includes('Dirilme Hastalığı')){toast('☠ Dirilme Hastalığı · '+String(sub||''));return}
  return _banner20.apply(this,arguments);
 };
 const _qReward20=qReward;
 qReward=function(q){
  const gear=!!(q&&(Number(q.item)>0||/^q\d+_m[024]$/.test(q.id)));
  const clean=q?Object.assign({},q,{item:0}):q;
  let s=_qReward20.call(this,clean);
  if(gear)s+=', seviye uyumlu ekipman';
  return s;
 };
 const _turnQ20=turnQ;
 turnQ=function(id){
  const p=G.p,q=QS[id];if(!p||!q||!qReady(id))return _turnQ20.apply(this,arguments);
  const milestone=/^q\d+_m[024]$/.test(id),oldItem=q.item,oldGen=genItem;
  const cap=p.lvl<8?0:p.lvl<15?1:p.lvl<25?2:p.lvl<40?3:p.lvl<60?4:5;
  const requestedItem=Number(q.item)||0;
  q.item=requestedItem?Math.max(1,Math.min(requestedItem,Math.max(1,Math.min(2,cap)))):0;
  if(milestone)q.item=0;
  genItem=function(ilvl,rar,slot,cls,opt){
   if(p.lvl<10&&(!slot||slot==='weapon'))slot=pick(['helm','chest','legs','boots','gloves','ring','amulet','offhand']);
   return oldGen.call(this,Math.min(Math.max(1,Number(ilvl)||1),p.lvl+1),Math.min(Math.max(0,Number(rar)||0),Math.min(2,cap)),slot,cls,opt);
  };
  try{_turnQ20.apply(this,arguments)}finally{genItem=oldGen;q.item=oldItem}
  if(milestone){
   const slots=p.lvl<10?['helm','chest','legs','boots','gloves','ring','amulet','offhand']:['weapon','helm','chest','legs','boots','gloves','ring','amulet','offhand'];
   const weights=p.lvl<10?[2,2,2,2,2,1,1,1]:[1,2,2,2,2,2,1,1,1];
   const slot=slots[rollW(weights)];
   const rar=Math.min(1,cap),it=oldGen.call(this,Math.min(Math.max(1,q.lv+1),p.lvl+1),rar,slot,p.cls);
   giveItem(it);toast('Görev ekipmanı: <span style="color:'+RAR[it.rar].c+'">'+it.name+'</span>',true);saveGame();
  }
 };
})();

/* =======================================================================
   MODULE: js/features/world/settlement-layout-overrides.js
   ======================================================================= */
/* Eldoria 7.9 — yerleşimlerin işlevsel ve görsel mahalle revizyonu */
(()=>{
 const near=(x,y,a,b,rx,ry)=>((x-a)/rx)**2+((y-b)/ry)**2<=1;
 townPlan=function(c){const t=c.tier||0,r=c.r,A=r+120,B=Math.round((r+120)*.76),cx=c.x,cy=c.y,ST=[];
  ST.push([cx-58,cy-B-250,cx+58,cy+B+230],[cx-A-240,cy-58,cx+A+240,cy+58],[cx-190,cy-190,cx+190,cy+190]);
  if(t>=1)ST.push([cx-A-60,cy-B-55,cx+A+60,cy-B+15],[cx-A-60,cy+B-15,cx+A+60,cy+B+55]);
  return {A,B,pr:t===0?160:t===1?195:235,ST,t};
 };
 vilPlan=function(v){const x=v.x,y=v.y,ST=[];ST.push([x-500,y-38,x+500,y+38],[x-38,y-220,x+38,y+220]);return {ST,C:[]}};
 townGround=function(x,y,camp,vils){const P=camp._p||(camp._p=townPlan(camp));for(const q of P.ST)if(x>q[0]&&x<q[2]&&y>q[1]&&y<q[3])return true;
  if(near(x,y,camp.x,camp.y,P.A+100,P.B+100))return true;
  for(const v of vils){if(Math.abs(x-v.x)>600||Math.abs(y-v.y)>500)continue;const V=v._p||(v._p=vilPlan(v));for(const q of V.ST)if(x>q[0]&&x<q[2]&&y>q[1]&&y<q[3])return true}return false};
 buildTowns=function(o){
  const {camp,villages,obs,lights,gdeco,T,R,zi,Zn}=o,tier=camp.tier||0,cx=camp.x,cy=camp.y,r=camp.r;
  const P=camp._p||(camp._p=townPlan(camp)),{A,B,pr}=P,rects=[],npcPos={},bd=T.bld||'timber';
  const b=n=>{for(const k of ['tb_'+bd+'_'+n,'tb_timber_'+n,'tb_stone_'+n])if(WA.props[k])return k;return null};
  const dims=k=>WA.props[k]?[WA.props[k][2],WA.props[k][3]]:[64,64];
  const inTown=(x,y)=>near(x,y,cx,cy,A+160,B+150)||villages.some(v=>Math.hypot((x-v.x)*.9,y-v.y)<550);
  // Yerleşim içindeki eski rastgele dekor ve binaları temizle; yol dışı ağaçlar kontrollü geri eklenir.
  for(let i=gdeco.length-1;i>=0;i--){const q=gdeco[i];if(inTown(q[1],q[2])&&/tree|pine|bush|oak|birch|willow|spruce|flower|grass|rock|stone/i.test(q[0]))gdeco.splice(i,1)}
  for(let i=obs.length-1;i>=0;i--){const q=obs[i];if(!q.way&&inTown(q.x,q.y))obs.splice(i,1)}
  const free=(x,y,w,h,pad=10)=>!rects.some(q=>x-w/2<q[2]+pad&&x+w/2>q[0]-pad&&y-h<q[3]+pad&&y>q[1]-pad);
  const building=(k,x,y,s=1)=>{if(!k||!WA.props[k])return false;const [w0,h0]=dims(k),w=w0*s,h=h0*s;if(!free(x,y,w,h,12))return false;
   const box=[x-w/2,y-h,x+w/2,y];rects.push(box);obs.push({x,y,k,s,box:[x-w/2+5,y-Math.min(h*.5,115),x+w/2-5,y-2]});return true};
  const prop=(k,x,y,s=1,rad=10)=>{if(!WA.props[k])return false;const [w0,h0]=dims(k),w=w0*s,h=Math.min(h0*s,48);if(!free(x,y,w,h,5))return false;rects.push([x-w/2,y-h,x+w/2,y]);obs.push({x,y,k,s,r:rad});return true};
  const set=(role,x,y)=>npcPos[role]=[Math.round(x),Math.round(y)];
  const lamp=(x,y)=>{if(prop('td_lamp',x,y,1.25,5))lights.push({x,y:y-48,r:100})};
  const roadDeco=(k,x,y,s=1)=>{if(WA.props[k])gdeco.push([k,x,y,s])};
  const houseSet=tier===0?['tc_cot_a','tc_cot_b','tc_cot_c','tc_cot_d','tc_long_e','tc_long_f']:
   tier===1?[b('house_cottage'),b('house_croft'),b('house_gable'),b('house_lane'),b('house_tall')]:
   [b('house_manor'),b('house_tall'),b('house_wide'),b('house_row'),b('house_gable')];
  const house=(k,x,y,s)=>building(k,x,y,s||(/^tc_/.test(k)?1: tier===2?1.2:1.08));
  const plaza=tier===0?165:tier===1?205:245;
  // Meydan: tek odak noktası, geniş yaya boşluğu.
  prop(tier===0?'td_well_roof':b('fountain'),cx,cy-30,tier===0?1.45:1.3,25);
  prop('td_bench',cx-112,cy+94,1.2,8);prop('td_bench',cx+112,cy+94,1.2,8);
  for(const dx of [-155,155])for(const dy of [-105,105])lamp(cx+dx,cy+dy);
  prop(b('board'),cx-68,cy-plaza-22,1.6,8);set('bounty',cx-112,cy-plaza+26);
  prop(b('board'),cx+68,cy-plaza-22,1.6,8);set('quest',cx+112,cy-plaza+26);
  // Kuzey: idare binası / saray ve kule muhafızı. NPC binanın önünde, yaklaşım yolu açık.
  const hall=tier===2?b('hall_great'):tier===1?b('hall_long')||b('hall'):b('hall');
  building(hall,cx,cy-B+150,tier===2?1.32:tier===1?1.35:1.15);set('trainer',cx+95,cy-B+235);
  // Batı: önemli, yenilenen mağaza. Han binası kullanılmıyor.
  const market=tier===2?b('auction_great'):b('auction_great')||b('auction');
  building(market,cx-A+145,cy-100,tier===0?1.12:1.2);set('shop',cx-A+145,cy-34);
  prop('td_stand',cx-A+260,cy-90,1.15,12);prop('td_crate',cx-A+260,cy-42,1,8);
  // Doğu: demirhane ve açıkça görülen örs alanı.
  building(tier===0?b('smithy'):b('smithy_great'),cx+A-145,cy-100,tier===0?1.35:1.22);
  set('smith',cx+A-145,cy-30);prop('td_anvil',cx+A-255,cy-75,1.25,8);prop('td_rack',cx+A-255,cy-25,1.15,8);
  // Güneydoğu: meslek loncası / atölye. Meslek NPC'leri tezgâh arkasında değil, giriş önünde.
  const workshop=tier===2?b('auction_great'):b('hall_long')||b('hall');
  building(workshop,cx+A-145,cy+plaza+155,tier===0?1.05:1.15);
  set('craft',cx+A-145,cy+plaza+235);set('side',cx+A-50,cy+plaza+235);set('gear',cx+A-240,cy+plaza+235);set('lockm',cx+A-320,cy+plaza+235);
  for(let i=0;i<3;i++){prop('td_table',cx+A-265+i*95,cy+plaza+100,1.1,10);prop('td_firewood',cx+A-265+i*95,cy+plaza+75,1,8)}
  // Güneybatı: tapınak ve hikâye NPC'si.
  building(tier===2?b('chapel_great'):b('chapel'),cx-A+145,cy+B-65,tier===0?1.2:1.35);
  set('lore',cx-A+145,cy+B+8);set('ally',cx+25,cy+B+8);
  // Rift / Sonsuz Kule NPC'si özel kule yapısının girişinde durur.
  building(b('tower'),cx-A+145,cy+B-265,tier===0?1.35:1.55);set('rift',cx-A+145,cy+B-180);
  // Kervanbaşı: tek, kompakt kervan alanı. At arabası NPC'nin hemen arkasında; samanlık dekoru da bu alana ait.
  set('caravan',cx+A+145,cy+plaza+10);
  prop('td_wagon',cx+A+145,cy+plaza-95,1.25,24);
  prop('td_hay_bales',cx+A+250,cy+plaza-80,1.05,12);prop('barrel',cx+A+245,cy+plaza-25,1,8);
  // Konut mahalleleri: yolun iki yanında hizalı, evlerin önünde bahçe/çit ve küçük yaşam detayları.
  const rows=tier===0?2:tier===1?3:4,cols=tier===0?5:6;
  for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
   const side=row%2===0?-1:1,x=cx-A+100+col*((2*A-200)/(cols-1)),y=cy+side*(plaza+180+Math.floor(row/2)*165);
   const k=houseSet[(row*cols+col+zi)%houseSet.length];house(k,x,y);
   if((row+col)%2===0){prop('td_trough',x+42,y+18,.85,7);prop('td_firewood',x-42,y+18,.9,7)}
  }
  // Kırsal görünüm: kasaba kenarında tarla ve çit; ağaçlar bina/NPC arkalarını kapatmayacak dış halkada.
  if(tier===0){
   for(const side of [-1,1]){const fx=cx+side*(A+235),fy=cy+B*.45;
    for(let i=0;i<6;i++)for(let j=0;j<4;j++)roadDeco('wheat',fx+i*34,fy+j*28,1);
    for(let i=0;i<4;i++){const x=fx+i*62;obs.push({x,y:fy-18,k:'w14_f',s:1,box:[x-28,fy-26,x+28,fy-17]});obs.push({x,y:fy+104,k:'w14_f',s:1,box:[x-28,fy+96,x+28,fy+104]})}
    prop('scarecrow',fx+205,fy+45,1,6);prop('td_hay_round',fx-25,fy+118,1,10);
   }
  }else{
   const wall=tier===1?'tb_stone_pier':'tb_stone_pier_tall';
   for(let x=cx-A;x<=cx+A;x+=64){if(Math.abs(x-cx)<125)continue;obs.push({x,y:cy-B,k:wall,s:1,box:[x-28,cy-B-16,x+28,cy-B]});obs.push({x,y:cy+B,k:wall,s:1,box:[x-28,cy+B-16,x+28,cy+B]})}
   for(let y=cy-B;y<=cy+B;y+=48){if(Math.abs(y-cy)<110)continue;obs.push({x:cx-A,y,k:wall,s:1,box:[cx-A-12,y-20,cx-A+12,y+20]});obs.push({x:cx+A,y,k:wall,s:1,box:[cx+A-12,y-20,cx+A+12,y+20]})}
   building(b('tower'),cx-A,cy-B,1.25);building(b('tower'),cx+A,cy-B,1.25);
   // Kule NPC'si ön girişinde, ağaç/duvar arkasında değil.
   set('tower',cx,cy-B+55);
  }
  // Yerleşim kenarındaki ağaç kümeleri yalnızca doğal sınır oluşturur; merkez ve NPC görüş hattı boş kalır.
  const treeKeys=Object.keys(WA.props).filter(k=>/^(tree|pine|oak|birch|spruce|willow)/i.test(k));
  if(treeKeys.length)for(let side of [-1,1])for(let i=0;i<8;i++){const k=treeKeys[(i+zi)%treeKeys.length],x=cx+side*(A+310+(i%2)*34),y=cy-B+60+i*95;roadDeco(k,x,y,1.05)}
  // Köyler: küçük, işlevi anlaşılır kümeler; köy tüccarı önünde gerçek ticarethane.
  const vnpcs=[];
  villages.forEach((v,vi)=>{
   const vx=v.x,vy=v.y,ty=v.ty||0,nm=VILN[(zi*3+vi*7)%VILN.length];v.name=nm;
   const villageHomes=tier===0?['tc_cot_a','tc_cot_b','tc_cot_c','tc_cot_d']:houseSet;
   prop(tier===0?'td_well_roof':'td_well_ring',vx,vy-28,1.2,18);
   for(let i=0;i<6;i++){const side=i<3?-1:1,col=i%3,k=villageHomes[(i+vi+ty)%villageHomes.length];house(k,vx+(col-1)*170,vy+side*145)}
   // Yerel pazar dükkânı, tezgâhlar arka planda değil binanın önünde.
   const localMarket=b('auction')||b('auction_great');building(localMarket,vx+265,vy-45,1.0);
   prop('td_stand',vx-260,vy-50,1.05,12);
   const eid='el'+zi+'_'+vi,iid='in'+zi+'_'+vi,sid='vs'+zi+'_'+vi;
   const elder=[vx-48,vy+60],innPos=[vx+55,vy+60],shopPos=[vx+265,vy+24];
   npcPos[eid]=elder;npcPos[iid]=innPos;npcPos[sid]=shopPos;v.ids=[eid,iid,sid];
   if(ty===0||ty===2){const fx=vx+(ty===0?1:-1)*390,fy=vy+100;for(let i=0;i<5;i++)for(let j=0;j<3;j++)roadDeco('wheat',fx+i*34,fy+j*28,1);prop('scarecrow',fx+170,fy+40,1,6);prop('td_haycover',fx-30,fy+105,1,12);prop('td_woodshed',vx-260,vy+220,1.1,16)}
   else {prop('td_stall'+(vi%4),vx-100,vy+125,1,14);prop('td_stall'+((vi+1)%4),vx+100,vy+125,1,14)}
   vnpcs.push(
    {id:eid,n:ELDN[(zi+vi)%ELDN.length],role:'elder',hi:nm+' köyünün muhtarıyım. Tarlalar, yollar ve çevredeki tehlikeler hakkında benden bilgi alabilirsin.',quests:(Zn.vq&&Zn.vq[vi])||[]},
    {id:iid,n:INNN[(zi+vi)%INNN.length],role:'inn',hi:nm+' köyünün yolcular için dinlenme yerindeyim. Yol haberleri ve sıcak yemek burada bulunur.'},
    {id:sid,n:VSHN[(zi*2+vi)%VSHN.length],role:'shop',hi:'Köyün ticarethanesine hoş geldin. Erzak ve yol ihtiyaçlarını burada bulabilirsin.'}
   );lights.push({x:vx,y:vy-15,r:145});
  });
  vnpcs.push({id:'cv'+zi,n:nm14(600+zi),role:'caravan',quests:['q'+zi+'_car'],hi:'Kervan mallarını güvenle ulaştırmak için yol muhafızlarına ihtiyacım var.'});
  if(Zn.vq&&Zn.vq.length>villages.length&&vnpcs.length){for(let i=villages.length;i<Zn.vq.length;i++)vnpcs[0].quests=vnpcs[0].quests.concat(Zn.vq[i]);for(const id of vnpcs[0].quests)if(QS[id])QS[id].npc=vnpcs[0].id}
  const mapped={},seen={};
  for(const n of Zn.npcs){if(npcPos[n.role]&&!seen[n.role]){mapped[n.id]=npcPos[n.role];seen[n.role]=1}}
  for(const k in npcPos)if(/^(el|in|vs)\d/.test(k))mapped[k]=npcPos[k];
  mapped['cv'+zi]=npcPos.caravan;
  Zn._npcPos=mapped;Zn._vnpcs=vnpcs;camp.name=Zn.name.split(' ')[0]+' '+CITYN[tier];
  lights.push({x:cx,y:cy-10,r:240+tier*60});
  return {x:cx,y:cy+pr-26};
 };
})();
