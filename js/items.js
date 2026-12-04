/* ================= Eşyalar v4: sınıf kilidi, görünür kademeler, setler, dayanıklılık, basma ================= */
const SLOTS=['weapon','offhand','helm','chest','legs','boots','gloves','ring','amulet'];
const SLOTN={weapon:'Silah',offhand:'Yan El',helm:'Başlık',chest:'Göğüs',legs:'Bacak',boots:'Çizme',gloves:'Eldiven',ring:'Yüzük',amulet:'Kolye'};
const STN={atk:'Saldırı',def:'Savunma',hp:'Can',mp:'Kaynak',str:'Güç',agi:'Çeviklik',int:'Zeka',vit:'Dayanıklılık',crit:'Kritik Şansı',critd:'Kritik Hasarı',spd:'Hız',life:'Can Çalma',eva:'Kaçınma',regen:'Tur Başı Yenilenme',xp:'Tecrübe Bonusu',gold:'Altın Bonusu'};
const PCT={crit:1,critd:1,life:1,eva:1,xp:1,gold:1};
const ARMT={warrior:'heavy',lancer:'heavy',cleric:'heavy',ranger:'light',rogue:'light',monk:'light',mage:'cloth',druid:'cloth'};
const ARMN={heavy:'Ağır Zırh',light:'Hafif Zırh',cloth:'Kumaş'};
const CLSK=Object.keys(CLS);
/* ---- Silahlar: [ad, görsel] kademe 0-6 ---- */
const WPN={
 sword:{c:'warrior',nn:'Kılıcı',t:[['Acemi Kılıcı','w_arming_iron'],['Lejyoner Kılıcı','w_arming_steel'],['Kartalkanat Palası','w_saber'],['Valmor Uzunkılıcı','w_longsword'],['Şafakçeliği Kılıcı','w_arming_gold'],['Aurelion Işınkılıcı','w_glow_blue'],['Seraphim Kızıl Işını','w_glow_red']]},
 axe:{c:'warrior',nn:'Baltası',t:[['Oduncu Baltası','w_waraxe'],['Kuzeyli Baltası','w_waraxe'],['Kanlıdiş Baltası','w_waraxe'],['Gorvath Savaş Baltası','w_waraxe'],['Kıyametağzı','w_waraxe'],['Drakkar Cellat Baltası','w_waraxe'],['Ragnar\'ın Son Sözü','w_waraxe']]},
 mace:{c:'warrior',nn:'Gürzü',t:[['Meşe Topuz','w_mace'],['Demir Gürz','w_mace'],['Çivili Morgenstern','w_mace'],['Thalgrim Gürzü','w_mace'],['Kutsal Çekiç','w_mace'],['Valkyr Gürzü','w_mace'],['Göktaşı Gürzü','w_mace']]},
 wand:{c:'mage',nn:'Asası',t:[['Çırak Asası','m_gnarled_medium'],['Budaklı Asa','m_gnarled_dark'],['Gümüşhalka Asası','m_loop_silver'],['Kristal Odak Asası','m_crystal_blue'],['Arkanum Asası','m_diamond_silver'],['Elmas Kraliyet Asası','m_diamond_gold'],['Yılantaç Asası','m_s_gold']]},
 bow:{c:'ranger',nn:'Yayı',t:[['Av Yayı','b_normal_light'],['Elfçam Yayı','b_normal_medium'],['Kara Kızılağaç Yayı','b_normal_dark'],['Sylvari Kıvrık Yayı','b_recurve_medium'],['Kanlı Kıvrık Yay','b_recurve_red'],['Çelik Uzunyay','b_great_steel'],['Altın Rüzgâr Yayı','b_great_gold']]},
 dagger:{c:'rogue',nn:'Hançeri',t:[['Kör Bıçak','w_dagger'],['Hırsız Hançeri','w_dagger'],['Gece Kaması','w_dagger'],['Zehirdiş Hançeri','w_dagger'],['Vex\'in Kaması','w_dagger'],['Gölgefısıltısı','w_dagger'],['Nyxara\'nın Dişi','w_dagger']]},
 scepter:{c:'cleric',nn:'Asası',t:[['Hacı Topuzu','w_mace'],['Kutsal Topuz','w_mace'],['Gümüş Haç Asası','m_loop_silver'],['Işık Halkası Asası','m_loop_gold'],['Seraph Asası','m_s_gold'],['Altın Hale Asası','m_diamond_gold'],['Aziz Valerius\'un Asası','m_s_red']]},
 spear:{c:'lancer',nn:'Mızrağı',t:[['Çoban Mızrağı','sp_spear_iron'],['Piyade Mızrağı','sp_long_iron'],['Uzun Mızrak','sp_long_medium'],['Deniz Tanrısı Çatalı','sp_trident_iron'],['Muhafız Teberi','sp_halberd'],['Ejderdiş Mızrağı','sp_dragon_gold'],['Kızıl Ejder Mızrağı','sp_dragon_red']]},
 staff:{c:'druid',nn:'Asası',t:[['Söğüt Değnek','m_gnarled_medium'],['Meşe Asa','m_gnarled_medium'],['Yosunlu Asa','m_gnarled_dark'],['Zümrüt Odak','m_crystal_green'],['Ay Kristali Asası','m_crystal_purple'],['Kadim Kök Asası','m_diamond_dark'],['Yggdra Dalı','m_s_dark']]},
 fist:{c:'monk',nn:'Pençesi',t:[['Bez Sargı',null],['Deri Sargı',null],['Demir Pençe',null],['Kaplan Pençesi',null],['Ejder Pençesi',null],['Gök Yumruğu',null],['Ki Kristali Pençe',null]]}
};
const OFF={
 shield:{nn:'Kalkanı',t:[['Tahta Kalkan','s_wood'],['Deri Kaplı Kalkan','s_roundbrown'],['Uçurtma Kalkanı','s_kitegray'],['Kızıl Haç Kalkanı','s_kiteredgray'],['Haçlı Kalkanı','s_crusader'],['Gümüş Ay Kalkanı','s_roundsilver'],['Sparta Aegisi','s_spartan']]},
 orb:{nn:'Küresi',t:[['Cam Küre','orb_white'],['Rün Kitabı','tome'],['Kristal Küre','orb_blue'],['Yıldız Küresi','orb_purple'],['Kadim Grimuar','tome2'],['Ejder Gözü','orb_red'],['Evren Küresi','orb_gold']]},
 quiver:{nn:'Sadağı',t:[['Deri Sadak','quiver_brown'],['Av Sadağı','quiver_brown'],['Elf Sadağı','quiver_green'],['Rüzgâr Sadağı','quiver_green'],['Ejder Sadağı','quiver_red'],['Gölge Sadağı','quiver_black'],['Sonsuz Sadak','quiver_gold']]},
 kama:{nn:'Kaması',t:[['Paslı Kama','w_dagger'],['Sol El Kaması','w_dagger'],['Gece Kaması','w_dagger'],['Akrep Kuyruğu','w_dagger'],['Kan Kaması','w_dagger'],['Fısıltı','w_dagger'],['Ay Tutulması','w_dagger']]},
 totem:{nn:'Totemi',t:[['Oyma Totem','totem_brown'],['Kurt Totemi','totem_brown'],['Ayı Totemi','totem_green'],['Kartal Totemi','totem_green'],['Ejder Totemi','totem_red'],['Gölge Totemi','totem_black'],['Dünya Ağacı Totemi','totem_gold']]},
 beads:{nn:'Tespihi',t:[['Ahşap Tespih','beads'],['Kemik Tespih','beads'],['Yeşim Tespih','beads'],['Kehribar Tespih','beads'],['Ejder Tespihi','beads'],['Göksel Tespih','beads'],['Nirvana Tespihi','beads']]}
};
/* ---- Zırhlar: aile -> yuva -> kademe -> [ad, görseller(erkek), görseller(kadın)?] ---- */
const ARM={
 heavy:{
  chest:[['Keten Gambeson',['c_shirt_gray']],['Sertleştirilmiş Deri',['c_leather_brown']],['Lejyon Zincir Zırhı',['c_chain','c_tabard_navy']],['Demir Göğüslük',['c_plate_iron','sh_leather_brown']],['Valmor Plaka Zırhı',['c_plate_steel','sh_plate_steel']],['Gümüş Muhafız Zırhı',['c_plate_silver','sh_plate_silver']],['Aurelion Altın Plakası',['c_plate_gold','sh_plate_gold']]],
  chestB:[['Keten Yelek',['c_shirt_brown']],['Kara Deri Zırh',['c_leather_black']],['Bordo Zincir Zırh',['c_chain','c_tabard_maroon']],['Bakır Göğüslük',['c_plate_copper']],['Bronz Savaş Zırhı',['c_plate_bronze','sh_plate_steel']],['Gümüş Lejyon Zırhı',['c_legion_silver','sh_plate_silver']],['Altın Lejyon Zırhı',['c_legion_gold','sh_legion_gold']]],
  helm:[['Keçe Başlık',['h_hood_brown']],['Zincir Başlık',['h_mail_iron']],['Kettle Miğferi',['h_kettle_steel']],['Barbuta',['h_barbuta_steel']],['Boynuzlu Armet',['h_horned_steel']],['Gümüş Armet',['h_armet_silver']],['Altın Tolga',['h_greathelm_gold']]],
  helmB:[['Kara Kukuleta',['h_hood_black']],['Çelik Zincir Başlık',['h_mail_steel']],['Demir Barbuta',['h_barbuta_iron']],['Çelik Armet',['h_armet_steel']],['Büyük Miğfer',['h_greathelm_steel']],['Gümüş Büyük Miğfer',['h_greathelm_silver']],['Boynuzlu Altın Miğfer',['h_horned_gold']]],
  legs:[['Kalın Pantolon',['l_pants_brown']],['Deri Pantolon',['l_pants_black']],['Lejyon Pantolonu',['l_pants_gray']],['Demir Dizlik',['l_plate_iron']],['Çelik Dizlik',['l_plate_steel']],['Gümüş Dizlik',['l_plate_silver']],['Altın Dizlik',['l_plate_gold']]],
  boots:[['Sandalet',['f_shoes_brown']],['Deri Çizme',['f_boots_brown']],['Kara Çizme',['f_boots_black']],['Demir Sabaton',['f_plate_iron']],['Çelik Sabaton',['f_plate_steel']],['Gümüş Sabaton',['f_plate_silver']],['Altın Sabaton',['f_plate_gold']]],
  gloves:[['Kumaş Eldiven',[]],['Deri Eldiven',['g_brown']],['Kara Eldiven',['g_black']],['Demir Eldiven',['g_iron']],['Çelik Eldiven',['g_steel']],['Gümüş Eldiven',['g_silver']],['Altın Eldiven',['g_gold']]]},
 light:{
  chest:[['Av Gömleği',['c_shirt_forest']],['Gezgin Deri Yeleği',['c_leather_brown']],['Gölgeyürüyen Zırhı',['c_leather_black']],['Kurtpostu Zırh',['c_leather_forest','sh_leather_brown']],['Bronz Kartal Zırhı',['c_legion_bronze']],['Sylvari Gümüş Yeleği',['c_legion_silver','sh_mantal_gray']],['Altın Rüzgâr Zırhı',['c_legion_gold','sh_mantal_black']]],
  chestB:[['Keten Gömlek',['c_shirt_brown']],['Orman Yeleği',['c_leather_forest']],['Kızıl Deri Zırh',['c_leather_maroon']],['Gece Zırhı',['c_leather_black','sh_leather_brown']],['Kara Tabard',['c_leather_black','c_tabard_black']],['Orman Muhafızı',['c_chain','c_tabard_forest']],['Altın Kartal Zırhı',['c_legion_gold']]],
  helm:[['Avcı Kukuletası',['h_hood_forest']],['Gece Kukuletası',['h_hood_black']],['Tüylü Şapka',['h_feather_forest']],['Kızıl Tüylü Şapka',['h_feather_maroon']],['Kuzgun Şapkası',['h_feather_black']],['Gümüş Barbuta',['h_barbuta_silver']],['Altın Kanatlı Taç',['h_crown_gold','ha_wings_gold']]],
  helmB:[['Kahve Kukuleta',['h_hood_brown']],['Bordo Kukuleta',['h_hood_maroon']],['Mavi Tüylü Şapka',['h_feather_blue']],['Lacivert Kukuleta',['h_hood_navy']],['Zincir Başlık',['h_mail_steel']],['Gümüş Kanatlı Başlık',['h_mail_steel','ha_wings_silver']],['Kızıl Taç',['h_crown_red']]],
  legs:[['Avcı Pantolonu',['l_pants_forest']],['Deri Tozluk',['l_pants_brown']],['Kara Tozluk',['l_pants_black']],['Bordo Tozluk',['l_pants_maroon']],['Gece Tozluğu',['l_pants_navy']],['Çelik Tozluk',['l_plate_iron']],['Altın Tozluk',['l_plate_gold']]],
  boots:[['Yumuşak Çizme',['f_shoes_brown']],['Gezgin Çizmesi',['f_boots_brown']],['Kara Çizme',['f_boots_black']],['Bordo Çizme',['f_boots_maroon']],['Sessiz Adım Çizmesi',['f_boots_forest']],['Rüzgâr Çizmesi',['f_plate_silver']],['Altın Kanat Çizmesi',['f_plate_gold']]],
  gloves:[['Avcı Eldiveni',['g_brown']],['Deri Eldiven',['g_black']],['Kara Eldiven',['g_black','br_iron']],['Demir Bilezik',['br_iron']],['Gümüş Bilezik',['br_silver']],['Altın Bilezik',['br_gold']],['Ejder Bileziği',['g_gold','br_gold']]]},
 cloth:{
  chest:[['Çırak Cübbesi',['c_shirt_brown'],['c_robe_brown']],['Kâtip Cübbesi',['c_shirt_navy'],['c_robe_blue']],['Arkanist Cübbesi',['c_tabard_navy'],['c_robe_purple']],['Mor Ay Cübbesi',['c_tabard_purple','sh_mantal_lavender'],['c_robe_purple','sh_mantal_lavender']],['Gece Mührü Cübbesi',['c_tabard_black','sh_mantal_black'],['c_robe_black','sh_mantal_black']],['Yıldız Dokuma Cübbe',['c_legion_silver','sh_mantal_lavender'],['c_robe_white','sh_mantal_lavender']],['Kadim Başbüyücü Cübbesi',['c_legion_gold','sh_mantal_black'],['c_robe_red','sh_mantal_black']]],
  chestB:[['Keten Cübbe',['c_shirt_gray'],['c_robe_brown']],['Orman Cübbesi',['c_shirt_forest'],['c_robe_forestgreen']],['Bordo Cübbe',['c_shirt_maroon'],['c_robe_red']],['Lacivert Tabard',['c_tabard_navy','sh_mantal_gray'],['c_robe_blue','sh_mantal_gray']],['Ak Tabard',['c_tabard_white','sh_mantal_lavender'],['c_robe_white']],['Zümrüt Cübbe',['c_tabard_forest','sh_mantal_forest'],['c_robe_forestgreen','sh_mantal_forest']],['Kızıl Arşimag Cübbesi',['c_tabard_maroon','sh_mantal_black'],['c_robe_red','sh_mantal_black']]],
  helm:[['Çırak Kukuletası',['h_hood_brown']],['Büyücü Şapkası',['h_wizard_brown']],['Mavi Arkana Şapkası',['h_wizard_blue']],['Lavanta Şapka',['h_wizard_lavender']],['Kara Büyücü Şapkası',['h_wizard_black']],['Ak Büyücü Şapkası',['h_wizard_white']],['Arkana Tacı',['h_crown_blue']]],
  helmB:[['Gri Kukuleta',['h_hood_gray']],['Bordo Şapka',['h_wizard_maroon']],['Lacivert Şapka',['h_wizard_navy']],['Mor Şapka',['h_wizard_purple']],['Turuncu Şapka',['h_wizard_orange']],['Kızıl Taç',['h_crown_red']],['Altın Taç',['h_crown_gold']]],
  legs:[['Keten Şalvar',['l_pants_brown']],['Lacivert Şalvar',['l_pants_navy']],['Bordo Şalvar',['l_pants_maroon']],['Kara Şalvar',['l_pants_black']],['Arkana Şalvarı',['l_pants_navy']],['Gümüş İşlemeli Şalvar',['l_plate_silver']],['Altın İşlemeli Şalvar',['l_plate_gold']]],
  boots:[['Terlik',['f_shoes_brown']],['Kumaş Ayakkabı',['f_shoes_black']],['Kara Çizme',['f_boots_black']],['Büyülü Ayakkabı',['f_boots_maroon']],['Rün Çizmesi',['f_boots_black']],['Yıldız Çizmesi',['f_plate_silver']],['Göksel Çizme',['f_plate_gold']]],
  gloves:[['Kumaş Eldiven',[]],['İpek Eldiven',['g_brown']],['Kara İpek Eldiven',['g_black']],['Rün Eldiveni',['g_black','br_silver']],['Arkana Eldiveni',['br_silver']],['Yıldız Eldiveni',['br_gold']],['Göksel Eldiven',['g_gold']]]}
};
const JEW={ring:[['Bakır Halka','ringS_black'],['Gümüş Yüzük','ringS_white'],['Mühür Yüzüğü','ring_black'],['Yakut Yüzük','ring_red'],['Safir Yüzük','ring_blue'],['Ejder Yüzüğü','ring_green'],['Yıldız Yüzüğü','ring_purple']],
 amulet:[['İp Tılsım','n_cross_bronze_green'],['Kemik Kolye','n_star_brass_blue'],['Taş Tılsım','n_gem_green'],['Gümüş Haç','n_cross_gold_blue'],['Kehribar Kolye','n_star_gold_yellow'],['Yakut Kolye','n_gem_red'],['Yıldız Kolyesi','n_star_gold_purple']]};
const ELADJ={fire:'Alevli',ice:'Buzlu',thun:'Şimşekli',earth:'Taşkıran',wind:'Rüzgârlı',holy:'Kutsal',dark:'Karanlık'};
const ADJ=['Sağlam','Keskin','Usta İşi','Parlak','Kraliyet','Kadim','Lejyon','Muhafız'];
/* seviyeye göre ad kademesi: düşük seviyede sade, yükseldikçe görkemli */
const ADJT=[['Sağlam','Dayanıklı','Özenli','Cilalı','Sıkı'],['Usta İşi','Parlak','Lejyon','Muhafız','Gümüş Kakmalı'],['Şövalye','Soylu','Rünlü','Kraliyet','Mühürlü'],['Kadim','Efsunlu','Göksel','Ejderkanı','Yıldız Dövmesi']];
const EPICTM=['Yeminin','Şafağın','Ayın','Gölgelerin','Fırtınanın','Buzulun','Alevin','Işığın','Avcının','Bekçinin','Gezginin','Kurdun'];
const nameTier=(ilvl,rar)=>{const v=ilvl+(rar>=4?12:0)+(rar>=5?10:0);return v<18?0:v<40?1:v<65?2:3};
/* taban adın gerçekten ne olduğuna göre isim (kitap->Kitabı, topuz->Topuzu ...) */
const NNT={orb:['Küresi','Kitabı','Küresi','Küresi','Grimuarı','Gözü','Küresi'],scepter:['Topuzu','Topuzu','Asası','Asası','Asası','Asası','Asası'],staff:['Değneği','Asası','Asası','Odağı','Asası','Asası','Dalı'],
 spear:['Mızrağı','Mızrağı','Mızrağı','Çatalı','Teberi','Mızrağı','Mızrağı'],fist:['Sargısı','Sargısı','Pençesi','Pençesi','Pençesi','Yumruğu','Pençesi'],mace:['Topuzu','Gürzü','Gürzü','Gürzü','Çekici','Gürzü','Gürzü'],
 sword:['Kılıcı','Kılıcı','Palası','Uzunkılıcı','Kılıcı','Kılıcı','Kılıcı'],kama:['Kaması','Kaması','Kaması','Kaması','Kaması','Kaması','Kaması']};
const NOUNF={heavy:{helm:'Miğferi',chest:'Zırhı',legs:'Dizlikleri'},light:{helm:'Başlığı',chest:'Yeleği',legs:'Tozlukları'},cloth:{helm:'Başlığı',chest:'Cübbesi',legs:'Şalvarı'}};
function nameFor(it){const base=baseName(it),T=nameTier(it.ilvl,it.rar),pick=a=>{const b=a.filter(x=>!base.includes(x.split(' ')[0]));return (b.length?b:a)[Math.floor(Math.random()*(b.length?b:a).length)]};
 if(it.rar>=3){if(T===0)return (it.el?ELADJ[it.el]:pick(ADJT[1]))+' '+base;
  if(T===1)return (it.el?ELT[it.el]:pick(EPICTM))+' '+nounOf(it);
  return pick(EPICN)+', '+(it.el?ELT[it.el]:pick(T===2?EPICTM.concat(EPICT.slice(0,8)):EPICT))+' '+nounOf(it)}
 if(it.el)return ELADJ[it.el]+' '+base;
 if(it.rar>=1)return pick(ADJT[Math.min(3,T+(it.rar>=2?1:0))])+' '+base;
 return base}
const EPICN=['Valdris','Aurelion','Morgrath','Seraphel','Kaelthorn','Ithilwen','Drakmor','Velarion','Nyxara','Thalanor','Grimhold','Elandor','Vorthak','Sylvaris','Azrathel','Oberyn','Malkorr','Lyssandra','Thorvald','Ravenna','Isolde','Cassius','Draven','Eldrath','Kharzul','Veyra','Ulthane','Corvane','Mirelle','Baelor','Zephyrine','Ashkar'];
const EPICT=['Şafağın','Kıyametin','Ejderin','Yıldızların','Fırtınanın','Gölgelerin','Buzulun','Alevin','Işığın','Hiçliğin','Ayın','Güneşin','Kanın','Ebediyetin','Kadimlerin','Kralların','Yeminin','Sonsuzluğun'];
const ELT={fire:'Alevin',ice:'Buzulun',thun:'Fırtınanın',earth:'Dağların',wind:'Rüzgârın',holy:'Işığın',dark:'Gölgelerin'};
const NOUNS={helm:'Tacı',chest:'Zırhı',legs:'Dizlikleri',boots:'Çizmeleri',gloves:'Eldivenleri',ring:'Yüzüğü',amulet:'Kolyesi'};
/* ---- Setler (Destansı, 4 parça: başlık/göğüs/bacak/çizme) ---- */
const SETS={
 valmor:{n:'Valmor Muhafızı',arm:'heavy',lv:15,b2:{def:.12},b4:{hp:.15,atk:.1},look:'cape_navy'},
 drakkar:{n:'Drakkar Savaş Lordu',arm:'heavy',lv:45,b2:{atk:.12},b4:{crit:8,life:5},look:'cape_red'},
 aurelion:{n:'Aurelion Işığı',arm:'heavy',lv:75,b2:{hp:.15},b4:{atk:.15,def:.15},look:'cape_white'},
 sylvari:{n:'Sylvari Gezgini',arm:'light',lv:15,b2:{spd:3},b4:{crit:6,atk:.1},look:'cape_forest'},
 nyx:{n:'Nyx Gecesi',arm:'light',lv:45,b2:{eva:6},b4:{atk:.15,critd:30},look:'cape_black'},
 zephyr:{n:'Zephyr Fırtınası',arm:'light',lv:75,b2:{spd:4},b4:{atk:.18,crit:8},look:'cape_teal'},
 arcanum:{n:'Arkanum Konseyi',arm:'cloth',lv:15,b2:{mp:.15},b4:{atk:.12,hp:.1},look:'cape_purple'},
 morwen:{n:'Morwen Kehaneti',arm:'cloth',lv:45,b2:{atk:.12},b4:{mp:.2,life:5},look:'cape_lavender'},
 celestia:{n:'Celestia Yıldızları',arm:'cloth',lv:75,b2:{hp:.15},b4:{atk:.2,crit:6},look:'cape_yellow'}};
const SETSLOT=['helm','chest','legs','boots'];
/* ---- Yardımcılar ---- */
const AFF={str:v=>1+v*.5,agi:v=>1+v*.5,int:v=>1+v*.5,vit:v=>1+v*.5,crit:v=>1.5+v*.06,critd:v=>5+v*.25,hp:v=>8+v*6,mp:v=>5+v*2.5,atk:v=>2+v*1.2,def:v=>3+v*1.1,spd:v=>1+v/12,life:v=>.8+v*.03,eva:v=>1+v*.04,regen:v=>2+v*1.2,xp:v=>2+v*.08,gold:v=>3+v*.12};
function rollRar(minR,bonus){const w=RAR.map((r,i)=>i<minR?0:r.w*(i>=2?1+bonus:1));let s=w.reduce((a,b)=>a+b,0),x=Math.random()*s;for(let i=0;i<w.length;i++){x-=w[i];if(x<=0)return i}return minR}
// görsel kademe: seviye + nadirlik. Her 9 seviyede bir yeni görünüm, nadir eşyalar bir adım önde.
const vtier=(ilvl,rar)=>cl(Math.floor((ilvl+2)/9)+(rar>=2?1:0)+(rar>=4?1:0),0,6);
const wtypes=cls=>CLS[cls].wpn;
function pickCls(main){return Math.random()<.78?main:pick(CLSK)}
function genItem(ilvl,rar,slot,cls,opt){
 opt=opt||{};cls=opt.anyCls?pickCls(cls):cls;slot=slot||pick(SLOTS.concat(['weapon','chest','weapon']));ilvl=cl(Math.round(ilvl),1,110);
 const R=RAR[rar],m=R.m,st={},it={id:uid(),slot,rar,ilvl,st,enh:0,cls};
 const vt=vtier(ilvl,rar);it.vt=vt;it.vv=Math.random()<.5?0:1;
 const prim=CLS[cls].primary;
 if(slot==='weapon'){it.wt=opt.wt||pick(wtypes(cls));st.atk=Math.round((5+ilvl*2.6)*m)}
 else if(slot==='offhand'){const o=CLS[cls].off;it.ot=o;
  if(o==='shield'){st.def=Math.round((3+ilvl*1.4)*m);st.hp=Math.round(ilvl*2.5*m)}
  else if(o==='orb'||o==='totem'){st.mp=Math.round((6+ilvl*1.6)*m);st.int=Math.round((1+ilvl*.3)*m)}
  else if(o==='beads'){st.mp=Math.round((4+ilvl*1.2)*m);st.agi=Math.round((1+ilvl*.3)*m)}
  else{st.atk=Math.round((2+ilvl*.9)*m);st.crit=+(1+ilvl*.04).toFixed(1)}}
 else if(slot==='helm'){st.def=Math.round((3+ilvl*1.2)*m);st.hp=Math.round(ilvl*3*m)}
 else if(slot==='chest'){st.def=Math.round((5+ilvl*1.8)*m);st.hp=Math.round(ilvl*4.2*m)}
 else if(slot==='legs'){st.def=Math.round((3+ilvl*1.3)*m);st.hp=Math.round(ilvl*2.4*m)}
 else if(slot==='boots'){st.def=Math.round((2+ilvl*.9)*m);st.spd=Math.max(1,Math.round(ilvl/14*m))}
 else if(slot==='gloves'){st.def=Math.round((2+ilvl*.8)*m);st.atk=Math.round((1+ilvl*.5)*m)}
 else if(slot==='ring'){st.crit=+(2+ilvl*.05).toFixed(1);st[prim]=Math.round((1+ilvl*.35)*m)}
 else{st.hp=Math.round((10+ilvl*4)*m);st[prim]=Math.round((1+ilvl*.3)*m)}
 if(ARMT[cls]==='cloth'&&slot!=='weapon'&&st.def){st.def=Math.round(st.def*.7);st.mp=(st.mp||0)+Math.round(ilvl*1.2*m)}
 if(ARMT[cls]==='light'&&slot!=='weapon'&&st.def){st.def=Math.round(st.def*.85);st.eva=+(st.eva||0)+.4}
 const pool=Object.keys(AFF).filter(k=>!(k in st)&&!((k==='life'||k==='xp'||k==='gold')&&rar<3));
 for(let i=0;i<R.aff&&pool.length;i++){const k=pool.splice(Math.floor(Math.random()*pool.length),1)[0];let v=AFF[k](ilvl)*(1+(rar-1)*.12)*rnd(.85,1.15);st[k]=PCT[k]||k==='crit'?+v.toFixed(1):Math.round(v)}
 if(opt.el)it.el=opt.el;else if(rar>=1&&slot!=='ring'&&slot!=='amulet'&&Math.random()<.12+rar*.1)it.el=pick(ELS);
 // set parçası
 if(opt.set||(rar===3&&SETSLOT.includes(slot)&&slot!=='weapon'&&Math.random()<.35)){const k=opt.set||pick(Object.keys(SETS).filter(k=>SETS[k].arm===ARMT[cls]&&ilvl>=SETS[k].lv-8));if(k&&SETS[k].arm===ARMT[cls]){it.set=k}}
 // isim
 const base=baseName(it);it.base=base;
 if(opt.name){it.name=opt.name;it.unique=1}
 else if(it.set)it.name=SETS[it.set].n+' '+(nounOf(it)||'Parçası');
 else it.name=nameFor(it);
 it.req=Math.max(1,ilvl-3);
 it.value=Math.round((10+ilvl*8)*m*m*(1+rar*.4));
 it.mdur=Math.round(30+ilvl*.6+rar*8);it.dur=it.mdur;
 return it;
}
function famOf(it){return ARM[ARMT[it.cls]]}
function baseRow(it){
 if(it.slot==='weapon')return WPN[it.wt].t[it.vt];
 if(it.slot==='offhand')return OFF[it.ot||CLS[it.cls].off].t[it.vt];
 if(it.slot==='ring'||it.slot==='amulet')return JEW[it.slot][it.vt];
 const F=famOf(it),k=(it.slot==='chest'||it.slot==='helm')&&it.vv?it.slot+'B':it.slot;return F[k][it.vt];
}
function baseName(it){return baseRow(it)[0]}
function nounOf(it){const vt=it.vt||0;if(it.slot==='weapon')return (NNT[it.wt]&&NNT[it.wt][vt])||WPN[it.wt].nn;if(it.slot==='offhand'){const o=it.ot||CLS[it.cls].off;return (NNT[o]&&NNT[o][vt])||OFF[o].nn}const f=NOUNF[ARMT[it.cls]];return (f&&f[it.slot])||NOUNS[it.slot]}
/* ---- Basma (+15), dayanıklılık ---- */
const ENHMAX=15;
const ENHCH=[1,1,1,.9,.8,.7,.6,.5,.4,.32,.25,.18,.13,.09,.06];
const enhChance=(it,dust)=>Math.min(1,ENHCH[it.enh]+(dust?.1:0));
const enhCost=it=>Math.round(it.value*.4*Math.pow(it.enh+1,1.3));
const enhStones=it=>1+Math.floor(it.enh/3);
const enhGlow=e=>e>=15?'#ff4d6d':e>=12?'#ff9a2e':e>=9?'#b86cff':e>=7?'#4f9cf5':null;
const broken=it=>it.dur!=null&&it.dur<=0;
const repairCost=it=>Math.round((it.mdur-it.dur)*(2+it.ilvl*.5)*(1+it.rar*.35));
function itemStats(it){const o={},k=enhMul(it);if(broken(it))return o;for(const a in it.st){o[a]=PCT[a]||a==='crit'?+(it.st[a]*(a==='crit'?1:k)).toFixed(1):Math.round(it.st[a]*k)}return o}
function itemScore(it){if(!it)return 0;const s=itemStats(it);return (s.atk||0)*3+(s.def||0)*1.3+(s.hp||0)*.25+(s.mp||0)*.12+((s.str||0)+(s.agi||0)+(s.int||0)+(s.vit||0))*2+(s.crit||0)*3+(s.critd||0)*1+(s.spd||0)*4+(s.life||0)*6+(s.eva||0)*4+(s.regen||0)*.4+(s.xp||0)+(s.gold||0)*.5+(it.el?8:0)}
const canUse=(it,p)=>!it.cls||it.cls===p.cls||((it.slot==='ring'||it.slot==='amulet'));
const fmt=(k,v)=>'+'+(Math.round(v*10)/10)+(PCT[k]||k==='crit'?'%':'')+' '+STN[k];
const sellPrice=it=>Math.max(1,Math.round(it.value*.35));
function setCount(p,k){return SETSLOT.filter(s=>p.eq[s]&&p.eq[s].set===k&&!broken(p.eq[s])).length}
function sigItem(key,cls){const d=EN[key],s=d.sig,ZB=ZONES.find(z=>z.boss===key),lv=ZB?ZB.bossLv:(d.wb?(WORLDBOSS.find(w=>w.key===key)||{lv:50}).lv:50);const it=genItem(lv+2,d.wb?5:4,s.slot,cls,{name:s.name,el:s.el});it.unique=1;return it}
/* ---- Görünüş ---- */
function visFor(it,sex){
 if(!it)return [];const row=baseRow(it);
 if(it.slot==='weapon'){let v=row[1];if(!v)return it.vt>=2?['br_'+(it.vt>=5?'gold':it.vt>=4?'silver':'iron')]:[];if(v==='w_glow_blue'&&it.el==='fire')v='w_glow_red';if(it.wt==='wand'&&it.vt===3)v='m_crystal_'+({fire:'red',ice:'blue',earth:'green',dark:'purple',holy:'orange',thun:'blue',wind:'green'}[it.el]||'blue');return [v]}
 if(it.slot==='offhand')return (it.ot||CLS[it.cls].off)==='shield'?[row[1]]:[];
 if(it.slot==='ring')return [];
 if(it.slot==='amulet')return it.rar>=1?[row[1]]:[];
 return ((sex==='f'&&row[2])?row[2]:row[1]).slice();
}
const CAPEC=[null,null,null,'cape_purple','cape_yellow','cape_red'];
function heroLook(p){
 const L={sex:p.look.sex,skin:p.look.skin,hair:p.look.hair,hc:p.look.hc,eyes:p.look.eyes,vis:[]};
 for(const s of ['legs','boots','chest','gloves','amulet','helm','weapon','offhand'])for(const v of visFor(p.eq[s],p.look.sex))if(v)L.vis.push(v);
 if(!p.eq.chest)L.vis.push(ARMT[p.cls]==='cloth'&&p.look.sex==='f'?'c_robe_brown':'c_shirt_brown');
 if(!p.eq.legs)L.vis.push('l_pants_brown');if(!p.eq.boots)L.vis.push('f_shoes_brown');
 let cape=null;const ch=p.eq.chest;if(ch&&ch.rar>=3)cape=CAPEC[ch.rar];
 for(const k in SETS)if(setCount(p,k)>=4)cape=SETS[k].look;
 const SB=p.sub&&SUB[p.sub];if(SB){for(const v of SB.look)if(v.startsWith('cape_'))cape=cape||v;else L.vis.push(v)}
 if(cape)L.vis.unshift(cape);
 if(p.awk&&SB)L.vis.unshift(SB.wings);
 L.hideHair=!!(p.eq.helm&&visFor(p.eq.helm,p.look.sex).some(v=>/h_(mail|kettle|barbuta|armet|greathelm|horned)/.test(v)));
 return L;
}
function maxRarity(p){let r=-1;for(const s of SLOTS){const it=p.eq[s];if(it)r=Math.max(r,it.rar)}return r}
function maxEnh(p){return p.eq.weapon?p.eq.weapon.enh||0:0}
/* ---- İkon ---- */
function itemIconKey(it){
 const row=baseRow(it);
 if(it.slot==='weapon')return row[1]||('fist_'+(it.vt>=5?'gold':it.vt>=3?'red':'brown'));
 if(it.slot==='offhand')return row[1];
 if(it.slot==='ring'||it.slot==='amulet')return row[1];
 const v=visFor(it,'m');return v.find(x=>/^(c_|h_|l_|f_|g_|br_)/.test(x))||v[0]||'g_brown';
}
const POTICON={hp:'pot_hp',mp:'pot_mp',cure:'pot_cure',rev:'pot_rev',elixir:'pot_elixir'};
const POTN={hp:'Can İksiri',mp:'Kaynak İksiri',cure:'Panzehir',rev:'Diriliş İksiri',elixir:'Kutsal Su'};
function matIcon(n){
 if(/Taşı$|Güçlendirme/.test(n))return n==='Güçlendirme Taşı'?'mat_orb':'mat_stone';
 if(/Tılsım/.test(n))return 'n_cross_gold_red';if(/Toz/.test(n))return 'mat_silk';
 if(/Kürk|Post|Kılı|Ayı/.test(n))return 'mat_fur';if(/Diş|Boynuz|Kemik/.test(n))return 'mat_bone';
 if(/İpek|Öz|Ruh/.test(n))return 'mat_silk';if(/Pul|Deri|Bez/.test(n))return 'mat_map';
 if(/Kanat|Tüy|İğne/.test(n))return 'mat_feather';if(/Tohum|Çiçek|Kabak/.test(n))return 'mat_leaf';
 if(/Kristal|Çekirdek|Göz/.test(n))return 'mat_orb';if(/Altın/.test(n))return 'mat_scroll';
 if(/Toprağı|Kanı/.test(n))return 'mat_mush';return 'mat_scroll';
}
/* ---- Malzemeler ve ganimet tabloları ---- */
function addMat(n,c){const p=G.p;p.mats[n]=(p.mats[n]||0)+c}
const rollW=w=>{let s=w.reduce((a,b)=>a+b,0),x=Math.random()*s;for(let i=0;i<w.length;i++){x-=w[i];if(x<=0)return i}return 0};
// ağırlıklar: [Sıradan, Seyrek, Nadir, Destansı, Efsanevi, Mitik]
const DROPT={norm:[68,25,6,.9,.1,0],elite:[0,55,35,9,1,0],rare:[0,0,55,37,7.5,.5],fb:[0,0,30,52,16,2],boss:[0,0,35,47,15,3],gob:[0,0,20,55,22,3],mimic:[0,50,40,9,1,0],wb:[0,0,0,30,60,10]};
function applyBonus(p,b){for(const k in b){const v=b[k];if(k==='atk')p.atk=Math.round(p.atk*(1+v));else if(k==='def')p.def=Math.round(p.def*(1+v));else if(k==='hp')p.maxHp=Math.round(p.maxHp*(1+v));else if(k==='mp')p.maxMp=Math.round(p.maxMp*(1+v));else if(k==='crit')p.crit+=v;else if(k==='critd')p.critd+=v;else if(k==='life')p.life+=v;else if(k==='eva')p.eva+=v;else if(k==='spd')p.spd+=v}}
/* ==== Eldoria 4.2: efsanevi etkiler, mücevherler, düşman mekanikleri, zindan & kule ==== */

/* ---------- 1) EFSANEVİ ETKİLER ---------- */
const LEGFX={
 echo:{n:'Yankı',d:v=>'Yeteneklerin %'+Math.round(v*100)+' ihtimalle bedavaya bir kez daha tetiklenir.',v:.2},
 twin:{n:'İkiz Fırtına',d:v=>'Alan hasarı yetenekleri ikinci kez %'+Math.round(v*100)+' güçle vurur.',v:.5},
 chain:{n:'Zincir Şimşek',d:v=>'Kritik vuruşlar başka bir düşmana %'+Math.round(v*100)+' şimşek hasarı sıçratır.',v:.6},
 spread:{n:'Yayılan Alev',d:()=>'Yanan bir düşman ölünce yanma tüm düşmanlara yayılır. Saldırıların %25 ihtimalle yakar.',v:.25},
 vamp:{n:'Kan Emici',d:v=>'Verdiğin tüm hasarın %'+Math.round(v*100)+'\'i can olarak döner.',v:.06},
 first:{n:'İlk Darbe',d:v=>'Savaştaki ilk hamlen +%'+Math.round(v*100)+' hasar verir.',v:1.2},
 exec:{n:'Cellat',d:v=>'Canı %25\'in altındaki düşmanlara +%'+Math.round(v*100)+' hasar.',v:.6},
 mana:{n:'Mana Akışı',d:v=>'Yetenekler %'+Math.round(v*100)+' daha az kaynak harcar.',v:.25},
 phoenix:{n:'Anka Tüyü',d:()=>'Savaş başına bir kez ölümcül darbeden %35 canla kalkarsın.',v:1},
 storm:{n:'Fırtına Çağrısı',d:v=>'Her turunun başında %'+Math.round(v*100)+' ihtimalle rastgele düşmana şimşek düşer.',v:.3},
 frost:{n:'Buz Kalbi',d:v=>'Sana vuran düşman %'+Math.round(v*100)+' ihtimalle donar.',v:.2},
 guard:{n:'Koruyucu Ruh',d:v=>'Tüm takımın %'+Math.round(v*100)+' daha az hasar alır.',v:.15},
 rage:{n:'Öfkeli Kan',d:()=>'Eksik canının her %2\'si için +%1 hasar.',v:1},
 focus2:{n:'Sonsuz Odak',d:v=>'Odak %'+Math.round(v*100)+' ihtimalle harcanmaz.',v:.35},
 giant:{n:'Dev Avcısı',d:v=>'Boss ve saha bosslarına +%'+Math.round(v*100)+' hasar.',v:.35},
 poison:{n:'Zehir Ustası',d:v=>'Saldırıların %'+Math.round(v*100)+' ihtimalle zehirler.',v:.35}
};
const LEGK=Object.keys(LEGFX);
function legLine(it){const L=LEGFX[it.uq];if(!L)return '';return '<div class="tleg"><b>✦ '+L.n+'</b> — '+L.d(legVal(it))+'</div>'}
/* ---------- 2) MÜCEVHERLER ---------- */
const GEMT={yakut:{n:'Yakut',c:'#ff4a5a',k:'atk',b:2.2},ametist:{n:'Ametist',c:'#b070ff',k:'def',b:2.2},topaz:{n:'Topaz',c:'#ffc24a',k:'hp',b:14},safir:{n:'Safir',c:'#4a8aff',k:'mp',b:8},zumrut:{n:'Zümrüt',c:'#3ad070',k:'crit',b:.9,flat:1},elmas:{n:'Elmas',c:'#e8f4ff',k:'critd',b:4,flat:1},opal:{n:'Opal',c:'#ff9ae0',k:'spd',b:.7,flat:1}};
const GEMQ=['','Kırık','Pürüzsüz','Kusursuz','Kraliyet'];
const gemName=(t,q)=>GEMQ[q]+' '+GEMT[t].n;
function gemParse(name){for(const t in GEMT)for(let q=1;q<=4;q++)if(gemName(t,q)===name)return[t,q];return null}
function gemVal(t,q,ilvl){const G2=GEMT[t];return G2.flat?+(G2.b*q*(q>2?1.25:1)).toFixed(1):Math.round(G2.b*q*(q>2?1.25:1)*(1+ilvl/12))}
const maxSock=it=>it.rar>=5?3:it.rar>=4?2:it.rar>=2?1:it.rar>=1?1:0;
function gemDropTier(L){return L>=70?(Math.random()<.4?3:2):L>=40?(Math.random()<.35?2:1)+(Math.random()<.1?1:0):L>=15?(Math.random()<.2?2:1):1}
function dropGem(L,why){const t=pick(Object.keys(GEMT)),q=Math.min(4,gemDropTier(L)),n=gemName(t,q);addMat(n,1);feed('<span style="color:'+GEMT[t].c+'">◆ '+n+'</span>'+(why?' · '+why:''));return n}
/* genItem / itemStats / tooltip / recalc kancaları */
{const _g=genItem;genItem=function(ilvl,rar,slot,cls,opt){const it=_g(ilvl,rar,slot,cls,opt);
  if(it.rar>=4&&!it.uq)it.uq=pick(LEGK);
  const ms=maxSock(it);it.sock=it.rar>=5?ms:it.rar>=4?Math.max(1,ms-(Math.random()<.5?1:0)):it.rar>=2?(Math.random()<.45?1:0):0;it.gems=[];return it}}
{const _s=itemStats;itemStats=function(it){const o=_s(it);if(it.gems&&it.gems.length&&!broken(it))for(const g of it.gems){if(!g)continue;const k=GEMT[g[0]].k;o[k]=+((o[k]||0)+gemVal(g[0],g[1],it.ilvl)).toFixed(1)}return o}}
{const _t=itemTipHTML;itemTipHTML=function(it){let h=_t(it);let ex=legLine(it);
  if(it.sock){ex+='<div class="tsock">';for(let i=0;i<it.sock;i++){const g=it.gems&&it.gems[i];ex+=g?'<span style="color:'+GEMT[g[0]].c+'">◆ '+gemName(g[0],g[1])+' (+'+gemVal(g[0],g[1],it.ilvl)+(GEMT[g[0]].flat?'%':'')+' '+STN[GEMT[g[0]].k]+')</span>':'<span class="mt">◇ Boş yuva</span>'}ex+='</div>'}
  return ex?h.replace('<div class="mt tval">',ex+'<div class="mt tval">'):h}}
{const _r=recalc;recalc=function(p){_r(p);const L={};for(const s of SLOTS){const it=p.eq[s];if(it&&it.uq&&!broken(it))L[it.uq]=(L[it.uq]||0)+legVal(it)}p.lfx=L}}
function legUpgradeOld(p){const all=SLOTS.map(s=>p.eq[s]).filter(Boolean).concat(p.bag);for(const it of all){if(it.rar>=4&&!it.uq)it.uq=pick(LEGK);if(it.sock==null){it.sock=it.rar>=4?maxSock(it):it.rar>=2&&Math.random()<.4?1:0;it.gems=[]}}}
/* Demirci: mücevher sekmesi */
const GEMPREF=['yakut','zumrut','elmas','opal','topaz','ametist','safir'];
// takılı mücevherlerin yerleri: {isim:[[eşya,yuva],...]}
function gemSlots(){const p=G.p,o={};SLOTS.forEach(s=>{const it=p.eq[s];if(it&&it.gems)it.gems.forEach((g,i)=>{if(g){const n=gemName(g[0],g[1]);(o[n]=o[n]||[]).push([it,i])}})});return o}
// birleştirme: önce çanta, eksik kalırsa takılı olanlardan; yeni mücevher boşalan ilk yuvaya geri takılır
function gemMergeOne(k,quiet){const p=G.p,g=gemParse(k);if(!g||g[1]>=4)return false;const EQ=gemSlots()[k]||[],n=p.mats[k]||0;if(n+EQ.length<3)return false;const c=gemMergeCost(g[1]);if(p.gold<c){if(!quiet)toast('Yeterli altının yok');return false}
 p.gold-=c;const fromBag=Math.min(3,n);p.mats[k]=n-fromBag;let spot=null;for(let i=0;i<3-fromBag;i++){const [it,si]=EQ[i];it.gems[si]=null;if(!spot)spot=[it,si]}
 const ng=[g[0],g[1]+1],nn=gemName(ng[0],ng[1]);if(spot){spot[0].gems[spot[1]]=ng}else addMat(nn,1);
 if(!quiet){sfx('mace');toast('Birleştirildi: '+nn+(spot?' (yuvaya geri takıldı: '+spot[0].name+')':''),true)}return nn}
function gemAutoFill(){const p=G.p;let n=0;const pool=()=>Object.keys(p.mats).filter(k=>gemParse(k)&&p.mats[k]>0).sort((x,y)=>{const a=gemParse(x),b=gemParse(y);return b[1]-a[1]||GEMPREF.indexOf(a[0])-GEMPREF.indexOf(b[0])});
 for(const s of SLOTS){const it=p.eq[s];if(!it)continue;for(let i=0;i<(it.sock||0);i++){if(it.gems&&it.gems[i])continue;
  // aynı eşyada aynı türü tekrar etmemeye çalış, mümkünse farklı statlar
  const have=new Set((it.gems||[]).filter(Boolean).map(g=>g[0]));const P=pool();const k=P.find(x=>!have.has(gemParse(x)[0]))||P[0];if(!k)return n;it.gems=it.gems||[];it.gems[i]=gemParse(k);p.mats[k]--;n++}}return n}
const gemMergeCost=q=>[0,60,400,2500][q];
const gemOutCost=it=>0;
// eşyadaki mücevherleri çantaya geri koyar; isim listesini döndürür
function stripGems(it){const out=[];if(!it||!it.gems)return out;it.gems.forEach((g,i)=>{if(g){const n=gemName(g[0],g[1]);addMat(n,1);out.push(n);it.gems[i]=null}});return out}
function gemNote(list){if(list.length)toast('◆ '+list.length+' mücevher çantana geri döndü',true)}
const sockCost=it=>Math.round((200+it.ilvl*60)*((it.sock||0)+1));
function gemAct(k,v,v2){const p=G.p;
 if(k==='gemsel'){G.gemSel={id:v,i:+v2}}
 else if(k==='gemput'){const s=G.gemSel,it=s&&findItem(s.id),g=gemParse(v);if(!it||!g||!(p.mats[v]>0))return;it.gems=it.gems||[];it.gems[s.i]=g;p.mats[v]--;G.gemSel=null;sfx('magic-holy-1',.5);toast('◆ '+v+' takıldı: '+it.name)}
 else if(k==='gemout'){const it=findItem(v),i=+v2,g=it&&it.gems&&it.gems[i];if(!g)return;it.gems[i]=null;addMat(gemName(g[0],g[1]),1);toast('Mücevher çıkarıldı')}
 else if(k==='gemmerge'){gemMergeOne(v)}
 else if(k==='gemoutall'){const l=[];SLOTS.forEach(sl=>{if(p.eq[sl])l.push(...stripGems(p.eq[sl]))});G.gemSel=null;if(l.length){sfx('magic-holy-1',.4);gemNote(l)}else toast('Takılı mücevher yok')}
 else if(k==='gemall'){const n=gemAutoFill();if(n){sfx('magic-holy-1',.5);toast('◆ '+n+' mücevher takıldı',true)}else toast('Takılacak uygun mücevher ya da boş yuva yok');G.gemSel=null}
 else if(k==='gemmergeall'){let n=0,last='',guard=0;for(;guard<200;guard++){const ks=[...new Set(Object.keys(p.mats).filter(x=>gemParse(x)&&p.mats[x]>0).concat(Object.keys(gemSlots())))].sort((x,y)=>gemParse(x)[1]-gemParse(y)[1]);let did=false;for(const x of ks){const r=gemMergeOne(x,true);if(r){n++;last=r;did=true;break}}if(!did)break}if(n){sfx('mace');toast(n+' birleştirme yapıldı · son: '+last,true)}else toast('Birleştirilecek mücevher yok (ya da altın yetmiyor)')}
 else if(k==='sockadd'){const it=findItem(v);if(!it||(it.sock||0)>=maxSock(it))return;const c=sockCost(it);if(p.gold<c||(p.mats['Güçlendirme Taşı']||0)<3)return;p.gold-=c;p.mats['Güçlendirme Taşı']-=3;it.sock=(it.sock||0)+1;it.gems=it.gems||[];sfx('mace');toast('Yeni yuva açıldı: '+it.name)}
 recalc(p);refreshUI();saveGame()}
/* ---------- 9) KADİM SETLER (6 parça, sınıfsız, seviye bandlı) ---------- */
const CSETS={
 gezgin:{n:'Yeşil Gezgin',lv:[8,20],c:'#5fe0a0',b:[[2,{hpP:.08},'Can +%8'],[4,{atkP:.06},'Saldırı +%6'],[6,{regen:.012,spd:2},'Her tur canın %1.2\'si yenilenir, hız +2']]},
 kurt:{n:'Kurt Avcısı',lv:[18,32],c:'#e0c070',b:[[2,{crit:4},'Kritik şansı +%4'],[4,{critd:15},'Kritik hasarı +%15'],[6,{first:.25,atkP:.08},'İlk hamle +%25 hasar, saldırı +%8']]},
 bekci:{n:'Demir Bekçi',lv:[28,42],c:'#a8c8e8',b:[[2,{defP:.1},'Savunma +%10'],[4,{hpP:.12},'Can +%12'],[6,{thorns:.08,low:.12},'Hasarın %8\'i yansır, canın azken +%12 hasar']]},
 firtina:{n:'Fırtına Çağıran',lv:[38,52],c:'#ffe24a',b:[[2,{el_thun:.1,el_wind:.1},'Şimşek ve rüzgâr hasarı +%10'],[4,{mpP:.15,mpT:.01},'Kaynak +%15, tur başı +%1 kaynak'],[6,{stCh:.2,crit:4},'Durum etkisi şansı +%20, kritik +%4']]},
 golge:{n:'Gölge Pençe',lv:[48,62],c:'#b070ff',b:[[2,{eva:4},'Kaçınma +%4'],[4,{crit:6},'Kritik şansı +%6'],[6,{dot:.3,life:2},'Yanık/zehir/kanama +%30, can çalma +%2']]},
 ejder:{n:'Ejder Kanı',lv:[58,72],c:'#ff7a3a',b:[[2,{el_fire:.15},'Ateş hasarı +%15'],[4,{atkP:.1},'Saldırı +%10'],[6,{boss:.15,pierce:.1},'Bosslara +%15, savunma delme +%10']]},
 kutsal:{n:'Kutsal Muhafız',lv:[68,82],c:'#fff2b0',b:[[2,{heal:.15},'İyileştirme +%15'],[4,{hpP:.15,defP:.1},'Can +%15, savunma +%10'],[6,{regen:.015,pot:.3},'Yenilenme +%1.5, iksirler +%30']]},
 kiyamet:{n:'Kıyamet Habercisi',lv:[80,100],c:'#ff4d6d',b:[[2,{atkP:.1},'Saldırı +%10'],[4,{critd:25,crit:6},'Kritik +%6, kritik hasarı +%25'],[6,{exP:.15,el_fire:.08,el_ice:.08,el_thun:.08,el_dark:.08,el_holy:.08,el_earth:.08,el_wind:.08},'İnfaz +%15, tüm element hasarı +%8']]}};
const CSETSLOT={weapon:'Kılıcı',helm:'Tacı',chest:'Zırhı',legs:'Dizlikleri',boots:'Çizmeleri',gloves:'Eldivenleri'};
function csetFor(L){const ks=Object.keys(CSETS);return ks.find(k=>L>=CSETS[k].lv[0]&&L<=CSETS[k].lv[1])||(L<8?null:ks[ks.length-1])}
function makeCSetItem(key,L){const S=CSETS[key],p=G.p,slot=pick(Object.keys(CSETSLOT));const it=genItem(cl(L,S.lv[0],S.lv[1]+3),3,slot,p.cls);it.cset=key;it.name=S.n+' '+(slot==='weapon'?nounOf(it):(nounOf(it)||CSETSLOT[slot]));return it}
function csetCount(p){const o={};for(const s of SLOTS){const it=p.eq[s];if(it&&it.cset)o[it.cset]=(o[it.cset]||0)+1}return o}
{const _tp=talPv;talPv=function(p,pv){_tp.apply(this,arguments);const C=csetCount(p);for(const k in C){const S=CSETS[k];if(!S)continue;for(const [n,fx] of S.b)if(C[k]>=n)for(const x in fx){if(x.startsWith('el_')){pv.el=pv.el||{};const e=x.slice(3);pv.el[e]=(pv.el[e]||0)+fx[x]}else pv[x]=(pv[x]||0)+fx[x]}}}}
{const _it=itemTipHTML;itemTipHTML=function(it){let h=_it(it);if(it&&it.cset&&CSETS[it.cset]){const S=CSETS[it.cset],n=csetCount(G.p)[it.cset]||0;
  const add='<div class="setbox" style="--sc:'+S.c+'"><b>✦ '+S.n+' Kadim Seti <small>('+n+'/6 kuşanılı)</small></b>'+S.b.map(([k,fx,d])=>'<div class="'+(n>=k?'on':'')+'">('+k+') '+d+'</div>').join('')+'</div>';const h2=h.replace(/<\/div>\s*$/,add+'</div>');h=h2===h?h+add:h2}return h}}
/* ---- 2) görünüm katmanları ---- */
{const _hl0=heroLook;heroLook=function(p){const L=_hl0(p),lk=p.look||{};
 Object.assign(L,{beard:lk.beard,bc:lk.bc,face:lk.face,ears:lk.ears});if(lk.hair==='bald')L.hair=null;
 const d=lk.dye||{},T=dyeHex(d.top),Lg=dyeHex(d.legs),Ft=dyeHex(d.feet);
 L.vis=L.vis.map(v=>/^(c_|sh_mantal|h_hood)/.test(v)?dyeVid2(v,T):/^l_pants/.test(v)?dyeVid2(v,Lg):/^f_(boots|shoes)/.test(v)?dyeVid2(v,Ft):v);
 const cp=dyeHex(lk.cape);if(cp){L.vis=L.vis.filter(v=>!/^cape_/.test(v));L.vis.unshift(tintVid('cape_white',cp,1))}
 return L}}
/* ---------------- 2) KASK + GARDIROP: görünüm katmanı ---------------- */
{const _hl1=heroLook;heroLook=function(p){const L=_hl1(p),T=p.tmog||{},sex=p.look&&p.look.sex;
 // eşyaya bağlı yuvalar
 for(const s of ITEMSLOT){const o=T[s];if(!o)continue;const orig=visFor(p.eq&&p.eq[s],sex);L.vis=L.vis.filter(v=>!orig.includes(v)&&!orig.some(x=>v.indexOf('~'+x+'~')>=0));
  if(s==='chest')L.vis=L.vis.filter(v=>!/^c_(shirt|robe)_brown$/.test(v));if(s==='legs')L.vis=L.vis.filter(v=>v!=='l_pants_brown');if(s==='boots')L.vis=L.vis.filter(v=>v!=='f_shoes_brown');
  L.vis.push(...wVids(o))}
 // kozmetik yuvalar
 for(const s of ['hacc','over','shoulder','belt','neck','back']){const o=T[s];if(o)L.vis.push(...wVids(o))}
 if(T.cape){L.vis=L.vis.filter(v=>!/^cape_|tint~cape_|^x_cape/.test(v));L.vis.unshift(...wVids(T.cape))}
 // kask görünümü
 const helmHidden=p.showHelm===false||!+SET.helm;
 if(helmHidden){const hv=visFor(p.eq&&p.eq.helm,sex).concat(T.helm?wVids(T.helm):[]);L.vis=L.vis.filter(v=>!hv.includes(v)&&!/^x_hat_|tint~x_hat_|^h_/.test(v)&&!/^x_hat_visor|^x_hat_accessory/.test(v));L.hideHair=false}
 else if(L.vis.some(v=>HELMX.test(v.replace(/^tint~/,''))))L.hideHair=true;
 else if(T.helm&&!T.helm.hide&&T.helm.k)L.hideHair=false;
 if(T.helm&&T.helm.hide)L.hideHair=false;
 return L}}
/* ---------------- 6) KAHRAMAN ATÖLYESİ: indirilen katmanlar ---------------- */
// heroLook: temel kıyafet modelleri (eşya yokken) + sırt/kemer/boyun
{const _hl2=heroLook;heroLook=function(p){const L=_hl2(p),lk=p.look||{},B=lk.base||{},d=lk.dye||{};
 Object.assign(L,{nose:lk.nose,brows:lk.brows,horns:lk.horns,hornc:lk.hornc,back:lk.back,backc:lk.backc,glasses:lk.glasses,wrinkles:lk.wrinkles,ears2:lk.ears2});
 const T=p.tmog||{},eq=p.eq||{};
 const rep=(slot,re,k,c)=>{if(!k||eq[slot]&&!/^c_shirt_brown|^c_robe_brown/.test('')||T[slot])return;L.vis=L.vis.filter(v=>!re.test(v));L.vis.push(xTint(k,dyeHex(c)))};
 const chestStarter=eq.chest&&(eq.chest.ilvl||1)<=1&&!eq.chest.rar;
 if(B.top&&(!eq.chest||chestStarter)&&!T.chest){L.vis=L.vis.filter(v=>!/^(c_|tint~c_)/.test(v));L.vis.push(xTint(B.top,dyeHex(d.top)))}
 if(B.legs&&!eq.legs&&!T.legs){L.vis=L.vis.filter(v=>!/l_pants/.test(v));L.vis.push(xTint(B.legs,dyeHex(d.legs)))}
 if(B.feet&&!eq.boots&&!T.boots){L.vis=L.vis.filter(v=>!/f_shoes|f_boots/.test(v));L.vis.push(xTint(B.feet,dyeHex(d.feet)))}
 if(B.cape&&!T.cape){L.vis=L.vis.filter(v=>!/^cape_|tint~cape_/.test(v));L.vis.unshift(xTint(B.cape,dyeHex(lk.cape)))}
 if(B.belt&&!T.belt)L.vis.push(xTint(B.belt,B.beltc));
 if(B.neck&&!T.neck)L.vis.push(xTint(B.neck,B.neckc));
 return L}}
/* ---------------- 3) GÖRÜNÜMLER EŞYALARLA GELİR (gardırop parayla değil, bulunarak açılır) ---------------- */
const APWT={sword:/weapon_sword_(arming|longsw|glowsword|scimitar|katana|rapier)/,dagger:/weapon_sword_dagger/,axe:/weapon_blunt_waraxe/,mace:/weapon_blunt_(mace|flail)/,spear:/weapon_polearm_(spear|longspear|halberd|trident|dragonspear)/,
 bow:/weapon_ranged_/,wand:/weapon_magic_(wand|simple|s$|diamond|loop|crystal)/,staff:/weapon_magic_(gnarled|loop|diamond|crystal)|weapon_polearm_cane/,scepter:/weapon_blunt_mace|weapon_magic_simple/,kama:/weapon_polearm_scythe/};
function apPool(it){if(!HAS_DL)return[];const all=Object.keys(LPCDL),A=ARMT[it.cls]||'light';
 const by=(re)=>all.filter(k=>re.test(k)&&MAN.lpc[k]);
 switch(it.slot){
  case 'helm':return A==='heavy'?by(/^x_hat_helmet_/):A==='cloth'?by(/^x_hat_(magic|hood|formal_tiara|formal_crown)/):by(/^x_hat_(hood|cap|tricorne|bandana|helmet_(barbarian|kettle|mail))/);
  case 'chest':return A==='heavy'?by(/^x_torso_(armour_plate|armour_legion|chainmail)/):A==='cloth'?by(/^x_torso_clothes_(robe|longsleeve)/):by(/^x_torso_(armour_leather|clothes_(longsleeve|sleeveless|shortsleeve)|jacket)/);
  case 'legs':return A==='heavy'?by(/^x_legs_(armour|skirts_legion|hose|pants)/):A==='cloth'?by(/^x_legs_(skirt|formal|pantaloons|widepants|pants)/):by(/^x_legs_(leggings|pants|pantaloons|cuffed|widepants|hose)/);
  case 'boots':return A==='heavy'?by(/^x_feet_(armour|boots)/):A==='cloth'?by(/^x_feet_(slippers|sandals|shoes)/):by(/^x_feet_(boots|shoes_ghillies|shoes)/);
  case 'gloves':return A==='heavy'?by(/^x_arms_armour/):by(/^x_arms_(gloves|bracers)/);
  case 'offhand':return (it.ot||CLS[it.cls].off)==='shield'?by(/^x_shield_/):[];
  case 'weapon':{const re=APWT[it.wt];return re?by(re):[]}}
 return[]}
function hashS(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function giveAp(it){if(!it||it.ap!==undefined||!ITEMSLOT.includes(it.slot))return;const pool=apPool(it);
 const ch=[.25,.45,.7,1,1,1][it.rar]||.3;if(!pool.length||Math.random()>ch){it.ap=null;return}
 it.ap=pool[hashS((it.base||it.name||'')+it.slot)%pool.length]}
{const _gi=genItem;genItem=function(){const it=_gi.apply(this,arguments);try{giveAp(it)}catch(e){}return it}}
{const _vf=visFor;visFor=function(it,sex){if(it&&it.ap&&MAN.lpc[it.ap])return [it.ap];return _vf(it,sex)}}
if(!SAVEF.includes('wseen'))SAVEF.push('wseen');
{const _wc=wCollect;wCollect=function(p){_wc(p);if(!p)return;p.wunl=p.wunl||{};p.wseen=p.wseen||{};
 for(const it of p.bag.concat(Object.values(p.eq||{}))){if(it&&it.ap&&!p.wunl[it.ap]){p.wunl[it.ap]=1;if(G.scene==='play'&&typeof notify==='function')notify('look','Yeni görünüm: '+trName(it.ap),'Gardıroba eklendi')}}}}
// sahip olunan eski eşyalara da görünüm ver (bir kez)
{const _lg=typeof loadGame==='function'?loadGame:null;setInterval(()=>{const p=G.p;if(!p||p._ap62)return;p._ap62=1;p.wunl=p.wunl||{};for(const it of p.bag.concat(Object.values(p.eq||{})))if(it&&it.ap===undefined&&it.rar>=1){giveAp(it);if(it.ap)p.wunl[it.ap]=1}},2000)}
if(!SAVEF.includes('_ap62'))SAVEF.push('_ap62');
// kanat & kuyruk: yalnızca tüccardan, pahalı
const WINGP=k=>{const t=(LPCDL[k]||{}).t;return t==='wings'?(/feathered|lunar|monarch/.test(k)?40000:/pixie|dragonfly/.test(k)?25000:18000):9000};
WCOST=function(k){return WINGP(k)};
// kozmetik görünümler (omuzluk, pelerin, kemer...) nadir canavarlardan, bosslardan ve sandıklardan çıkar
const COSM=['hacc','over','shoulder','belt','neck','cape','helm','chest','legs','boots'];
function dropLook(chance,src){const p=G.p;if(!p||!HAS_DL||Math.random()>chance)return;p.wunl=p.wunl||{};
 const pool=[];for(const s of COSM)for(const k of dlOf(WTYPES[s]))if(!p.wunl[k])pool.push(k);if(!pool.length)return;const k=pick(pool);p.wunl[k]=1;
 notify('look','Yeni görünüm: '+trName(k),(src||'Ganimet')+' · gardıroba eklendi');sfx('k2:item',.6)}
async function paintWings(){const p=G.p;for(const cv of document.querySelectorAll('canvas.wingprev')){const k=cv.dataset.k;try{const L=heroLook(p);L.vis=L.vis.filter(v=>!/^x_(wings|tail)/.test(v));L.vis.push(k);await preloadLook(L);
  await Promise.all(lookVids(L).map(v=>IMG[LPCSHEET(v)]&&IMG[LPCSHEET(v)].p));const sp=charSprite(L),c=cv.getContext('2d');c.imageSmoothingEnabled=false;c.clearRect(0,0,72,72);drawChar(c,sp,'walk',/wings/.test(k)?0:1,0,36,68,1.05,{})}catch(e){}}}
// seviye gerekliliği: belirgin şerit
{const _ic=itemCell;itemCell=function(it,act,extra){let h=_ic.apply(this,arguments);if(it&&G.p&&G.p.lvl<it.req)h=h.replace(/<i class="lv">Sv\d+<\/i>/,'<i class="lvreq">Sv '+it.req+'</i>').replace('class="cell ','class="cell toolow ');return h}}
{const _ik=itemIconKey;itemIconKey=function(it){if(it&&it.ap){const a=it.ap;it.ap=null;try{return _ik(it)}finally{it.ap=a}}return _ik(it)}}
/* ---------------- 19) DEMİRCİ: örs başında güçlendirme sahnesi ---------------- */
let ENHA=null;
 // animasyon durumu
function enhList(p){return SLOTS.map(s=>p.eq[s]).filter(Boolean).concat(p.bag.filter(it=>it.rar>=1))}
function enhStageHTML(p){const L=enhList(p);let sel=L.find(i=>i.id===G.enhSel)||L[0];if(!sel)return '<p class="mt">Güçlendirilecek eşya yok.</p>';G.enhSel=sel.id;
 const stones=p.mats['Güçlendirme Taşı']||0,charm=p.mats['Koruma Tılsımı']||0,dust=p.mats['Şans Tozu']||0;
 const mx=sel.enh>=ENHMAX,c=enhCost(sel),ns=enhStones(sel),ch=enhChance(sel,G.enhDust&&dust>0),risk=sel.enh>=7;
 let h='<div class="enhw"><div class="enhl">'+L.map(it=>'<button class="enhi'+(it.id===sel.id?' on':'')+'" data-act="enhsel:'+it.id+'">'+itemCell(it,'x')+'<span><b style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</b><small>'+(it.enh>=ENHMAX?'Azami':'+'+(it.enh||0)+' → +'+((it.enh||0)+1)+' · %'+Math.round(enhChance(it,G.enhDust&&dust>0)*100))+'</small></span></button>').join('')+'</div>';
 h+='<div class="enhs"><div class="anvil"><canvas id="enhcv" width="300" height="190"></canvas><div class="enhit">'+itemCell(sel,'x')+'</div></div>'+
  '<div class="enhn" style="color:'+RAR[sel.rar].c+'">'+esc(sel.name)+'</div><div class="enhlv"><b>+'+(sel.enh||0)+'</b><i>➜</i><b class="nx">'+(mx?'MAKS':'+'+((sel.enh||0)+1))+'</b></div>'+
  (mx?'<p class="mt">Bu eşya en yüksek seviyede.</p>':'<div class="enhch"><div class="ebar"><i style="width:'+Math.round(ch*100)+'%"></i></div><span>Başarı şansı <b>%'+Math.round(ch*100)+'</b>'+(risk?' · <em>başarısızlıkta 1 kademe düşer</em>':' · başarısızlıkta eşya korunur')+'</span></div>'+
  '<div class="enhcost"><span class="'+(stones>=ns?'':'dn')+'">'+icoHTML('mat_orb',20)+ns+' / '+stones+' taş</span><span class="'+(p.gold>=c?'':'dn')+'">'+fmtN(c)+' altın</span></div>'+
  '<div class="enhopt"><button class="chip'+(G.enhDust?' sel':'')+'" data-act="enhopt:dust"'+(dust?'':' disabled')+'>'+icoHTML('mat_silk',18)+' Şans Tozu ×'+dust+' <small>+%10</small></button><button class="chip'+(G.enhProt?' sel':'')+'" data-act="enhopt:prot"'+(charm?'':' disabled')+'>'+icoHTML('n_cross_gold_red',18)+' Koruma Tılsımı ×'+charm+' <small>düşmeyi önler</small></button></div>'+
  '<button class="btn big gold enhgo" data-act="enh2:'+sel.id+'"'+(p.gold<c||stones<ns?' disabled':'')+'>GÜÇLENDİR</button>')+'</div></div>';
 return h}
function enhCanvas(){const cv=$('enhcv');if(!cv)return;const c=cv.getContext('2d'),W=300,H=190,A=ENHA,t=performance.now()/1000;c.imageSmoothingEnabled=false;c.clearRect(0,0,W,H);
 // örs
 const ax=W/2,ay=132;c.fillStyle='#1a1410';c.fillRect(ax-70,ay+22,140,10);c.fillStyle='#3a3e48';c.fillRect(ax-62,ay-8,124,18);c.fillRect(ax-30,ay+10,60,14);c.fillRect(ax-48,ay+22,96,8);c.fillStyle='#5a606c';c.fillRect(ax-62,ay-8,124,3);c.fillRect(ax+62,ay-6,14,6);
 // kor ışığı
 const glow=A&&A.ph==='hit'?.5+.5*Math.sin(t*20):.25+.1*Math.sin(t*2);let g=c.createRadialGradient(ax,ay-30,4,ax,ay-30,90);g.addColorStop(0,'rgba(255,170,60,'+glow*.5+')');g.addColorStop(1,'rgba(255,120,20,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
 if(!A)return;const k=(t-A.t0);
 if(A.ph==='hit'){// çekiç
  const n=Math.floor(k/.32),ph=(k%.32)/.32,up=ph<.7?ph/.7:1-(ph-.7)/.3;const hx=ax+36,hy=ay-44-up*40;c.save();c.translate(hx,hy);c.rotate(-.6+up*.9);c.fillStyle='#6b4524';c.fillRect(-2,0,4,38);c.fillStyle='#8a909c';c.fillRect(-12,-8,24,12);c.fillStyle='#c8ced8';c.fillRect(-12,-8,24,2);c.restore()}
 for(const s of A.sp){s.x+=s.vx/60;s.y+=s.vy/60;s.vy+=320/60;s.l-=1/60;if(s.l>0){c.fillStyle=s.c;c.fillRect(s.x|0,s.y|0,s.s,s.s)}}A.sp=A.sp.filter(s=>s.l>0);
 if(A.ph==='res'){const q=Math.min(1,k/.5);
  if(A.res==='ok'){c.globalCompositeOperation='lighter';for(let i=0;i<16;i++){const a=i/16*TAU+k;c.strokeStyle='rgba(255,220,120,'+(1-q)+')';c.lineWidth=2;c.beginPath();c.moveTo(ax+Math.cos(a)*20*q,ay-40+Math.sin(a)*20*q);c.lineTo(ax+Math.cos(a)*90*q,ay-40+Math.sin(a)*90*q);c.stroke()}c.globalCompositeOperation='source-over'}
  if(A.res==='down'){c.fillStyle='rgba(200,30,20,'+(.4*(1-q))+')';c.fillRect(0,0,W,H);c.strokeStyle='#ff5a3a';c.lineWidth=2;c.beginPath();c.moveTo(ax-8,ay-70);c.lineTo(ax+4,ay-50);c.lineTo(ax-6,ay-38);c.lineTo(ax+6,ay-20);c.stroke()}
  if(A.res==='fail'){c.fillStyle='rgba(120,120,130,'+(.5*(1-q))+')';for(let i=0;i<8;i++){c.beginPath();c.arc(ax+Math.cos(i)*30*q,ay-40-q*20+Math.sin(i*2)*10,10*(1-q*.5),0,TAU);c.fill()}}}}
setInterval(()=>{if($('enhcv'))enhCanvas()},33);
function enhSparks(n,col){const A=ENHA;if(!A)return;for(let i=0;i<n;i++)A.sp.push({x:150+rnd(-10,10),y:118,vx:rnd(-140,140),vy:rnd(-220,-60),l:rnd(.3,.7),c:pick(col),s:rnd(1,3)|0})}
{const _s=sfx;sfx=function(){if(G._muteSfx)return;return _s.apply(this,arguments)}}
/* ---------------- 20) MÜCEVHER ATÖLYESİ: yeni tasarım, ses ve parıltı ---------------- */
const pgem=(t,q,sz)=>'<i class="pgem q'+q+'" style="--gc:'+GEMT[t].c+';font-size:'+(sz||1)+'em"><b></b></i>';
function gemHTML(){const p=G.p,sel=G.gemSel,EQ=gemSlots();
 const names=[...new Set(Object.keys(p.mats).filter(k=>gemParse(k)&&p.mats[k]>0).concat(Object.keys(EQ)))].sort((x,y)=>{const a=gemParse(x),b=gemParse(y);return GEMPREF.indexOf(a[0])-GEMPREF.indexOf(b[0])||b[1]-a[1]});
 const items=SLOTS.map(s=>p.eq[s]).filter(Boolean);
 const empty=items.reduce((n,it)=>{for(let i=0;i<(it.sock||0);i++)if(!(it.gems&&it.gems[i]))n++;return n},0),bagN=Object.keys(p.mats).filter(k=>gemParse(k)&&p.mats[k]>0).reduce((n,k)=>n+p.mats[k],0);
 const canMerge=names.some(k=>{const g=gemParse(k);return g[1]<4&&(p.mats[k]||0)+(EQ[k]||[]).length>=3});
 let h='<div class="gemtools"><button class="btn sm gold" data-act="gemall"'+(empty&&bagN?'':' disabled')+'>◆ Boş yuvalara tak'+(empty?' ('+empty+')':'')+'</button><button class="btn sm" data-act="gemmergeall"'+(canMerge?'':' disabled')+'>⬆ Hepsini birleştir</button><button class="btn sm ghost" data-act="gemoutall"'+(Object.keys(EQ).length?'':' disabled')+'>◇ Hepsini çıkar</button></div>';
 h+='<div class="gemw"><div class="gemitems"><h5>Kuşanılan Eşyalar</h5>';
 for(const it of items){const ms=maxSock(it);h+='<div class="gitem">'+itemCell(it,'x')+'<div class="gin"><b style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</b><div class="gsocks">';
  for(let i=0;i<(it.sock||0);i++){const g=it.gems&&it.gems[i],on=sel&&sel.id===it.id&&sel.i===i;
   h+=g?'<button class="gsock full" data-gs="'+it.id+':'+i+'" data-act="gemout:'+it.id+':'+i+'" data-tx="'+gemName(g[0],g[1])+' · +'+gemVal(g[0],g[1],it.ilvl)+(GEMT[g[0]].flat?'%':'')+' '+STN[GEMT[g[0]].k]+' · çıkarmak için tıkla">'+pgem(g[0],g[1],1.3)+'</button>':'<button class="gsock'+(on?' on':'')+'" data-gs="'+it.id+':'+i+'" data-act="gemsel:'+it.id+':'+i+'" data-tx="Boş yuva · seçip sağdan mücevher tak"><i class="emp"></i></button>'}
  for(let i=(it.sock||0);i<ms;i++)h+='<span class="gsock lockd" data-tx="Kapalı yuva"></span>';
  if(!ms)h+='<small class="mt">Bu eşyada yuva olamaz</small>';
  h+='</div></div>'+((it.sock||0)<ms?'<button class="btn sm" data-act="sockadd:'+it.id+'"'+(p.gold<sockCost(it)||(p.mats['Güçlendirme Taşı']||0)<3?' disabled':'')+'>Yuva aç<small>'+fmtN(sockCost(it))+' · 3 taş</small></button>':'')+'</div>'}
 h+='</div><div class="gempouch"><h5>Mücevher Kesesi</h5>'+(sel?'<p class="gsel">Seçili yuvaya takmak için bir mücevhere tıkla.</p>':'')+'<div class="ggrid">';
 if(!names.length)h+='<p class="mt">Henüz mücevherin yok. Elitler, nadir yaratıklar, bosslar, bulmacalar ve zindanlar düşürür.</p>';
 for(const k of names){const [t,q]=gemParse(k),n=p.mats[k]||0,e=(EQ[k]||[]).length,tot=n+e;
  h+='<div class="gcard'+(sel&&n>0?' can':'')+'" data-gk="'+k+'"'+(sel&&n>0?' data-act="gemput:'+k+'"':'')+'>'+pgem(t,q,1.9)+'<b style="color:'+GEMT[t].c+'">'+k+'</b><small>+'+gemVal(t,q,p.lvl)+(GEMT[t].flat?'%':'')+' '+STN[GEMT[t].k]+'</small><span class="gcnt">×'+n+(e?' <i>+'+e+' takılı</i>':'')+'</span>'+
   (q<4?'<div class="gm3">'+[0,1,2].map(i=>'<span class="'+(i<tot?'on':'')+'"></span>').join('')+'</div>'+(tot>=3?'<button class="btn sm" data-act="gemmerge:'+k+'"'+(p.gold<gemMergeCost(q)?' disabled':'')+'>Birleştir · '+fmtN(gemMergeCost(q))+'</button>':''):'<small class="gmax">En yüksek kalite</small>')+'</div>'}
 return h+'</div></div></div>'}
/* ==== Eldoria 7.1: denge, envanter, yemekler, etki paneli ==== */

/* ---------- 1) NADİRLİK VE EFSANEVİ ETKİ DENGESİ ---------- */
// Efsanevi ve mitik eşyalar gerçekten nadir; düşük seviyede hiç düşmez
RAR[3].w=2.2;
RAR[4].w=.3;
RAR[5].w=.04;
Object.assign(DROPT,{norm:[70,25,4.6,.38,.02,0],elite:[0,62,32,5.6,.4,0],rare:[0,0,62,34,3.8,.2],fb:[0,14,56,28,2,.1],boss:[0,14,56,27.5,2.3,.2],gob:[0,0,45,48,6.5,.5],mimic:[0,55,38,6.6,.4,0],wb:[0,0,20,55,22,3]});
function rarCap(ilvl,rar){if(rar>=5&&ilvl<55)rar=4;if(rar>=4&&ilvl<22)rar=3;if(rar>=3&&ilvl<8)rar=2;return rar}
{const _g=genItem;genItem=function(ilvl,rar,slot,cls,opt){if(!(opt&&opt.name))rar=rarCap(Math.round(ilvl),rar);return _g.call(this,ilvl,rar,slot,cls,opt)}}
// temel değerler kısıldı, eşya seviyesiyle ölçeklenir, aynı etki üst üste binince tavanı var
Object.assign(LEGFX.echo,{v:.12});
Object.assign(LEGFX.twin,{v:.3});
Object.assign(LEGFX.chain,{v:.35});
Object.assign(LEGFX.vamp,{v:.03});
Object.assign(LEGFX.first,{v:.45});
Object.assign(LEGFX.exec,{v:.3});
Object.assign(LEGFX.mana,{v:.15});
Object.assign(LEGFX.storm,{v:.12});
Object.assign(LEGFX.frost,{v:.1});
Object.assign(LEGFX.guard,{v:.08});
Object.assign(LEGFX.focus2,{v:.2});
Object.assign(LEGFX.giant,{v:.2});
Object.assign(LEGFX.poison,{v:.18});
const LEGCAP={echo:.22,twin:.5,chain:.55,vamp:.05,first:.7,exec:.5,mana:.25,storm:.22,frost:.2,guard:.15,focus2:.3,giant:.35,poison:.3,spread:.25,phoenix:1,rage:1};
function legVal(it){const L=LEGFX[it.uq];if(!L)return 0;if(L.v>=1&&(it.uq==='phoenix'||it.uq==='rage'))return L.v;return +(L.v*Math.max(.3,Math.min(1,(it.ilvl||1)/60))*(it.rar>=5?1.3:1)).toFixed(3)}
{const _r=recalc;recalc=function(p){const r=_r.apply(this,arguments);if(p&&p.lfx)for(const k in p.lfx)if(LEGCAP[k]!=null)p.lfx[k]=Math.min(p.lfx[k],LEGCAP[k]);return r}}
// düşük seviye eşyada güçlü ek özellik yok: can çalma / tecrübe / altın sadece Sv 15+
{const _g=genItem;genItem=function(){const it=_g.apply(this,arguments);try{if(it.ilvl<15&&it.st)for(const k of ['life','xp','gold'])delete it.st[k]}catch(e){}return it}}
/* ---------- 3) MALZEME AÇIKLAMALARI ---------- */
function matUses(k){const U=[];
 for(const r of RCP)if(r[4]&&r[4][k])U.push(r[1]);
 for(const id in RCPS){const R=RCPS[id];try{if(rcpMats(R)[k]&&!U.includes('Eşya tarifleri'))U.push('Eşya tarifleri')}catch(e){}}
 for(const R of (typeof WOODR!=='undefined'?WOODR:[]))if(R.m&&R.m[k])U.push(R.n);
 for(const R of (typeof COOKR!=='undefined'?COOKR:[]))if(R[2]&&R[2][k])U.push(R[0]);
 return [...new Set(U)]}
function matSrc(k){const E=[];for(const id in EN){const d=EN[id];if(d.mat&&d.mat[0]===k&&!d.fb&&!id.startsWith('ng_'))E.push(d.n.split(',')[0])}return [...new Set(E)]}
function matDesc(k){let d='',src='';
 if(typeof CURD!=='undefined'&&CURD[k])d=CURD[k][1];
 else if(k==='Şeref Nişanı')d='Ödül Panosu sözleşmelerinden kazanılır. Panodaki Nişan Takası\'nda iksir, güçlendirme malzemesi ve görünüm sandığı alınır.';
 else if(typeof gemParse==='function'&&gemParse(k)){const [t,q]=gemParse(k);d='Mücevher. Demircide eşyanın boş yuvasına takılır: '+STN[GEMT[t].k]+' verir. Aynı türden 3 tanesi bir üst kaliteye birleştirilebilir.'}
 else if(typeof FISH!=='undefined'&&FISH.some(f=>f[0]===k)){const f=FISH.find(f=>f[0]===k);d='Balık ('+FRAR[f[1]]+'). Zanaatkâr > Aşçılık\'ta yemeğe dönüşür; tüccara da satılabilir.'}
 else if(typeof MEAT!=='undefined'&&MEAT.includes(k)){d='Et. Kurt, domuz, ayı, ejder gibi yaratıklardan düşer. Zanaatkâr > Aşçılık\'ta yemek yapılır.'}
 else if(NODEK.ore.mats.includes(k))d='Maden cevheri. Maden damarlarından kazma ile çıkarılır (Madencilik). Demircilik ve mücevhercilikte kullanılır.';
 else if(NODEK.herb.mats.includes(k))d='Şifalı bitki. Haritadaki ot kümelerinden toplanır (Bitkicilik). Simyada iksir, aşçılıkta baharat olur.';
 else if(NODEK.wood.mats.includes(k))d='Kereste. Kadim ağaç kütüklerinden kesilir (Odunculuk). Marangozlukta olta/alet, demircilikte silah sapı olur.';
 else{const S=matSrc(k);if(S.length){d='Yaratık ganimeti. Görevlerde ve Ödül Panosu siparişlerinde istenir; tüccarda satılır.';src=S.slice(0,3).join(', ')}else d='Değerli bir malzeme. Tüccara satılabilir.'}
 const U=matUses(k);return {d,src,use:U.slice(0,5).join(', ')+(U.length>5?' …':'')}}
/* ---------- 10) GÜÇLENDİRME: her basamak bir öncekinden daha değerli ---------- */
const ENHSTEP=[0,.04,.04,.04,.06,.06,.06,.09,.09,.09,.13,.13,.13,.18,.18,.18];
function enhMul(it){const e=Math.min(15,it.enh||0);let m=1;for(let i=1;i<=e;i++)m+=ENHSTEP[i];return m}
/* ---------- 2) GANİMET: iyi eşya çok nadir, bosslar cömert ---------- */
Object.assign(DROPT,{norm:[80,18,1.9,.1,0,0],elite:[18,62,18,1.9,.1,0],rare:[0,35,52,12,1,0],fb:[0,0,40,48,11,1],boss:[0,0,0,62,33,5],gob:[0,40,48,11,1,0],mimic:[0,60,35,5,0,0],wb:[0,0,0,45,45,10]});
function rollDrops(f){const p=G.p,L=f.lvl,out=[],g=(t,b)=>genItem(L+(b||0)+ri(-1,1),rollW(DROPT[t]),undefined,p.cls,{anyCls:true});
 if(f.added){if(Math.random()<.02)out.push(g('norm'));return out}
 if(f.d.wb){out.push(sigItem(f.type,p.cls));out.push(g('wb',2))}
 else if(f.boss){out.push(g('boss',2),g('boss',2));if(Math.random()<.5)out.push(g('fb',2));if(f.d.sig)out.push(sigItem(f.type,p.cls))}
 else if(f.d.fb){out.push(g('fb',1));if(Math.random()<.4)out.push(g('rare',1))}
 else if(f.d.rare){out.push(g('rare',1));if(Math.random()<.25)out.push(g('rare',1))}
 else if(f.d.evt){out.push(g('gob'));if(Math.random()<.35)out.push(g('rare'))}
 else if(f.d.mimic)out.push(g('mimic'));
 else if(f.elite){if(Math.random()<.3)out.push(g('elite'))}
 else if(Math.random()<.06)out.push(g('norm'));
 if(f.ritual){try{dropGem(evLv(f.lvl));addMat('Şans Tozu',1)}catch(e){}out.push(g('rare',1))}
 return out}
// v7.0 ek ganimet katmanlarını kıs (nadir yaratık ve olay)
DROPT.rareX=[0,0,55,40,5,0];
/* ---------- 12) YETENEK AĞACI: daha çok düğüm, piksel simgeler, dal bazlı sıfırlama ---------- */
Object.assign(ARMT,{bloodknight:'heavy',shaman:'cloth'});
/* ---------- iksirler ve malzemeler ---------- */
Object.assign(POTICON,{hp:'7:P_Red01',mp:'7:P_Blue01',cure:'7:P_Green01',rev:'7:P_Yellow01',elixir:'7:P_White01'});
{const _mi=matIcon;matIcon=function(n){const s=String(n||'');try{
 const ores=NODEK.ore.mats,herbs=NODEK.herb.mats,woods=NODEK.wood.mats,fr=(NODEK.forage||{}).mats||[];let i;
 if((i=ores.indexOf(s))>=0)return '7:I_Rock0'+(i+1);if((i=herbs.indexOf(s))>=0)return '7:'+['I_Leaf','I_Clover','I_C_Lemon','I_C_GreenPepper','I_FrogLeg'][i];if((i=woods.indexOf(s))>=0)return '7:'+['W_Staff08','W_Staff01','W_Staff04','W_Staff02','W_Staff07'][i];
 if((i=fr.indexOf(s))>=0)return '7:'+['I_C_Mushroom','I_C_Mulberry','I_C_Radish','I_Bottle02','I_C_Nut'][i];
 const M=[[/Benekli Mantar/,'I_C_Mushroom'],[/Mantar/,'I_C_Mushroom'],[/Güçlendirme Taşı/,'I_Crystal01'],[/Şans Tozu/,'I_Crystal03'],[/Tılsım/,'Ac_Medal01'],[/Şeref Nişanı/,'Ac_Medal03'],[/Yıldız Kristali/,'I_Crystal02'],[/Maymuncuk|Anahtar/,'I_Key02'],[/Fıçı/,'I_Bottle04'],[/Petek|Bal/,'I_Bottle02'],
  [/Yakut/,'I_Ruby'],[/Safir/,'I_Sapphire'],[/Zümrüt|Yeşim/,'I_Jade'],[/Ametist/,'I_Amethist'],[/Elmas/,'I_Diamond'],[/Opal|İnci/,'I_Opal'],[/Akik|Topaz|Kehribar/,'I_Agate'],
  [/Et|Biftek/,'I_C_RawMeat'],[/Balık|Alabalık|Levrek|Sazan|Somon|Turna/,'I_C_RawFish'],[/Kürk|Post|Kılı|Yün/,'I_WolfFur'],[/Diş|Pençe/,'I_Fang'],[/Boynuz|Kemik|Kafatası/,'I_Bone'],[/Tüy/,'I_Feather01'],[/Kanat/,'I_BatWing'],[/Göz/,'I_Eye'],[/Kabuk/,'I_SolidShell'],[/Dokunaç/,'I_Tentacle'],[/İpek|Kumaş|Ağ/,'I_Fabric'],[/Parşömen|Sayfa/,'I_Scroll'],[/Mürekkep/,'I_Ink'],
  [/Reçine|Öz|Özsu|Zehir|Kan/,'I_Bottle01'],[/Kömür|Kül/,'I_Coal'],[/Külçe|Demir|Çelik/,'I_SilverBar'],[/Altın/,'I_GoldBar'],[/Kristal|Parça|Rün/,'I_Crystal02'],[/Yaprak|Ot|Çiçek|Kök/,'I_Leaf'],[/Tohum|Fındık/,'I_C_Nut'],[/Ekmek/,'I_C_Bread'],[/Su/,'I_Water']];
 for(const [re,k] of M)if(re.test(s))return '7:'+k}catch(e){}const r=_mi.apply(this,arguments);const m=r7(r);return m?'7:'+m:r}}
/* ---------- eşyalar: tür ve kademeye göre ---------- */
{const _ik=itemIconKey;itemIconKey=function(it){try{const lv=Math.max(0,Math.min(1,((it.req||1)-1)/90)),seed=it.id||it.name,cl=ARMT[it.cls]||'light';let b=null;
 if(it.slot==='weapon'){b=WT7[it.wt]||'W_Sword';if(it.rar>=4&&IC7['W_Gold_'+b.slice(2)]!=null)return '7:W_Gold_'+b.slice(2);if(it.wt==='wand'&&IC7N.W_Book&&it.cls==='mage'&&h7(seed)%3===0)b='W_Book'}
 else if(it.slot==='offhand'){b=OT7[it.ot||(CLS[it.cls]||{}).off]||'E_Metal';if(b==='E_Metal'&&lv<.2)b='E_Wood';if(b==='E_Metal'&&it.rar>=4)b='E_Gold'}
 else if(it.slot==='helm')b=cl==='cloth'?'C_Hat':'C_Elm';else if(it.slot==='chest')b=cl==='heavy'?(lv<.5?'A_Armour':'A_Armor'):'A_Clothing';else if(it.slot==='legs')b=cl==='heavy'?'A_Armour':'A_Clothing';
 else if(it.slot==='boots')b='A_Shoes';else if(it.slot==='gloves')b='W_Fist';else if(it.slot==='ring')b='Ac_Ring';else if(it.slot==='amulet')b=h7(seed)%3?'Ac_Necklace':'Ac_Medal';
 if(b){const n=/^(W_|A_Shoes|C_Elm)/.test(b)?ic7(b,seed,Math.min(1,lv+it.rar*.05)):ic7(b,seed);if(n)return '7:'+n}}catch(e){}return _ik.apply(this,arguments)}}
