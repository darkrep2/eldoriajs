'use strict';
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
function enhMul(it){const e=it.enh||0;return 1+Math.min(e,10)*.07+Math.max(0,e-10)*.1}
const enhChance=(it,dust)=>Math.min(1,ENHCH[it.enh]+(dust?.1:0));
const enhCost=it=>Math.round(it.value*.4*Math.pow(it.enh+1,1.3));
const enhStones=it=>1+Math.floor(it.enh/3);
const enhGlow=e=>e>=15?'#ff4d6d':e>=12?'#ff9a2e':e>=9?'#b86cff':e>=7?'#4f9cf5':null;
const broken=it=>it.dur!=null&&it.dur<=0;
const repairCost=it=>Math.max(1,Math.round(((it.mdur-it.dur)/Math.max(1,it.mdur))*it.value*.48*(1+it.rar*.06)));
function itemStats(it){const o={},k=enhMul(it);if(broken(it))return o;for(const a in it.st){o[a]=PCT[a]||a==='crit'?+(it.st[a]*(a==='crit'?1:k)).toFixed(1):Math.round(it.st[a]*k)}return o}
function itemScore(it){if(!it)return 0;const s=itemStats(it);return (s.atk||0)*3+(s.def||0)*1.3+(s.hp||0)*.25+(s.mp||0)*.12+((s.str||0)+(s.agi||0)+(s.int||0)+(s.vit||0))*2+(s.crit||0)*3+(s.critd||0)*1+(s.spd||0)*4+(s.life||0)*6+(s.eva||0)*4+(s.regen||0)*.4+(s.xp||0)+(s.gold||0)*.5+(it.el?8:0)}
const canUse=(it,p)=>!it.cls||it.cls===p.cls||((it.slot==='ring'||it.slot==='amulet'));
const fmt=(k,v)=>'+'+(Math.round(v*10)/10)+(PCT[k]||k==='crit'?'%':'')+' '+STN[k];
const sellPrice=it=>Math.max(1,Math.round(it.value*.30));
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
