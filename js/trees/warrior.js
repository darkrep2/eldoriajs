/* ================= SAVAŞÇI — 10 yetenek ağacı =================
   Oyuncu bir ağacı tamamen doldurur, ikinci bir ağaçtan birkaç düğüm alır.
   Düğüm biçimi ve etkiler: js/skills.js ve js/mechanics.js başındaki açıklamalar. */
TREES.warrior=[
 {id:'wound',n:'Yara Haritacısı',ic:'S_Sword',
  rule:'Vuruşların düşmanın başına, koluna, bacağına ya da gövdesine yara açar. Aynı bölgeye üçüncü yara o bölgeyi kırar: kolu kırık düşman zayıf vurur, bacağı kırık olan sırasını kaçırır, başı kırık olan yetenek kullanamaz. Dört bölge kırılınca infaz açılır.',
  combo:'Topal Bırak ile bacağı kır, sıra ona gelmeden Kemik Haritası ile yaraları yay, dört köşe kırılınca Dört Köşe Hükmü ile bitir.',
  nodes:[
   // I. kademe — yara açmanın temelleri
   {id:'w_nester',n:'Neşter Darbesi',kind:'a',tier:1,pos:[0,0],ic:'S_Sword07',rage:15,
    do:[{t:'dmg',pow:1},{t:'cnt',key:'wound',n:1,region:'most'}],combo:'Hep aynı bölgeyi hedefler: üç kez arka arkaya vurursan o bölge kırılır.'},
   {id:'w_okuma',n:'Bölge Okuması',kind:'a',tier:1,pos:[1,0],ic:'I_Eye',rage:20,
    do:[{t:'dmg',pow:.8},{t:'cnt',key:'wound',n:2,region:'least'}],combo:'Yaraları dağıtır; Kemik Haritası ve Dört Köşe Hükmü için zemin hazırlar.'},
   {id:'w_defter',n:'Kesik Defteri',kind:'p',tier:1,pos:[2,0],ic:'I_Scroll',trig:'hit',
    do:[{t:'cnt',key:'wound',n:1,region:'hit'}],d:'Temel saldırın da dahil her vuruşun yara bırakır.'},
   {id:'w_sogukkan',n:'Soğukkanlı Cerrah',kind:'p',tier:1,pos:[3,0],ic:'P_Red',trig:'break',
    do:[{t:'rage',n:8}],bridge:'Kan Borcu: kırılan her bölge borcundan 5 siler.'},
   // II. kademe — yaraları yönlendirmek
   {id:'w_kemik',n:'Kemik Haritası',kind:'a',tier:2,pos:[0,1],req:['w_nester'],ic:'E_Bones',rage:30,cd:1,
    do:[{t:'dmg',pow:1.3},{t:'cnt',key:'wound',n:2,region:'most'}],d:'Kırık bölgeler sayılmaz: darbe en çok yaralı açık bölgeye sıçrar.',
    combo:'Neşter Darbesi bir bölgeyi kırdıktan sonra kullan: iki yara bir sonraki bölgeye geçer.',bridge:'Kıyamet Saati: kırılan her bölge o düşmanın hüküm saatini bir tur hızlandırır.'},
   {id:'w_topal',n:'Topal Bırak',kind:'a',tier:2,pos:[1,1],req:['w_okuma'],ic:'A_Shoes03',rage:25,cd:2,
    do:[{t:'dmg',pow:.9},{t:'cnt',key:'wound',n:2,region:'leg'}],combo:'Bacak kırılınca düşman sırasının sonuna düşer: arada iki kez vurursun.'},
   {id:'w_sinir',n:'Sinir Düğümü',kind:'p',tier:2,pos:[2,1],ic:'S_Thunder03',trig:'break',
    do:[{t:'status',k:'stun',ch:.5,dur:1}]},
   {id:'w_acik',n:'Açık Yara',kind:'p',tier:2,pos:[3,1],ic:'S_Poison02',trig:'hit',
    if:[{broken:'any'}],do:[{t:'status',k:'bleed',ch:.6,dur:3}]},
   // III. kademe — yaraları harcamak
   {id:'w_silah',n:'Silahsızlandır',kind:'a',tier:3,pos:[0,2],req:['w_kemik'],ic:'W_Sword09',rage:40,cd:3,
    do:[{t:'dmg',pow:.7},{t:'cnt',key:'wound',n:3,region:'arm'}],d:'Kolu tek hamlede kırar: düşman bundan sonra zayıf vurur.'},
   {id:'w_des',n:'Yarayı Deş',kind:'a',tier:3,pos:[1,2],req:['w_topal'],ic:'W_Dagger07',rage:35,cd:2,
    do:[{t:'custom',fn:'yarayiDes',d:'açık bölgelerdeki her yara için ×0.3 hasar vurur ve o yaraları siler; kırık bölgeler kalır'}],
    combo:'Bölge Okuması ile yaraları dağıttıktan sonra kullan: dört bölgede ikişer yara ×2.4 eder.'},
   {id:'w_sabir',n:'Cerrahın Sabrı',kind:'p',tier:3,pos:[2,2],ic:'I_Clock',trig:'kill',
    do:[{t:'custom',fn:'yaraAktar',d:'ölen düşmanın yaralarının yarısı en yakın düşmana geçer'}]},
   {id:'w_atlas',n:'Kanlı Atlas',kind:'p',tier:3,pos:[3,2],ic:'I_Map',trig:'crit',
    do:[{t:'cnt',key:'wound',n:2,region:'least'}]},
   {id:'w_gogus',n:'Göğüs Kafesi',kind:'p',tier:3,pos:[1.5,3],ic:'A_Armour02',trig:'break',
    if:[{broken:'torso'}],do:[{t:'status',k:'defdn',dur:3}]},
   // IV. kademe — infaz
   {id:'w_dortkose',n:'Dört Köşe Hükmü',kind:'a',tier:4,pos:[0,4],req:['w_silah'],ic:'S_Sword15',rage:60,cd:4,
    do:[{t:'custom',fn:'dortKose',d:'dört bölgesi de kırık hedefi anında öldürür (bosslara canlarının %25\'i kadar hasar)'},{t:'dmg',pow:1,if:[{not:{broken:'all'}}],txt:'aksi halde ×1 hasar'}]},
   {id:'w_ders',n:'Anatomi Dersi',kind:'a',tier:4,pos:[1,4],req:['w_des'],ic:'W_Book03',rage:45,cd:3,tgt:'all',
    do:[{t:'dmg',pow:.6},{t:'cnt',key:'wound',n:1,region:'least'}]},
   {id:'w_muhur',n:'Yara Mührü',kind:'p',tier:4,pos:[2,4],ic:'Ac_Medal02',trig:'hit',
    do:[{t:'custom',fn:'yaraMuhru',d:'hedefin her kırık bölgesi için ×0.15 ek hasar'}]},
   {id:'w_hafiza',n:'Kesik Hafızası',kind:'p',tier:4,pos:[3,4],ic:'I_Book',trig:'battleStart',
    do:[{t:'cnt',key:'wound',n:1,region:'least',to:'allFoes'}]},
   // imza
   {id:'w_usta',n:'Anatomi Ustası',kind:'p',tier:5,pos:[1.5,5],req:['w_dortkose'],ic:'S_Light02',trig:'break',
    do:[{t:'custom',fn:'anatomi',d:'kırılan her bölge, o düşmanın bu savaş boyunca aldığı bütün hasarı %12 artırır'}]}
  ]},
 {id:'echo',n:'Yankı Çeliği',ic:'S_Wind',rule:'Her yetenek bir yankı bırakır ve bir sonraki turda yarı güçle kendini tekrarlar. Yankıyı geciktirebilir, iki yankıyı birleştirebilir ya da başka hedefe kaydırabilirsin.',nodes:[]},
 {id:'doom',n:'Kıyamet Saati',ic:'S_Shadow',rule:'Düşmanlara geri sayan hüküm sayaçları koyarsın; sıfıra inince büyük bir etki patlar. Saati hızlandırabilir, geri sarabilir ya da başka düşmana devredebilirsin.',nodes:[]},
 {id:'debt',n:'Kan Borcu',ic:'S_Fire',rule:'Hasarı şimdi değil sonra almayı seçersin. Borcun büyüdükçe güçlenirsin; öldürdüğün her düşman borcunu öder. Ödeyemezsen hepsi tek seferde gelir.',nodes:[]},
 {id:'oath',n:'Yemin Taşıyıcısı',ic:'S_Holy',rule:'Tur başında bir yemin edersin. Tutarsan ödül alırsın, bozarsan bedel ödersin. Yeminler birbirine zincirlenir.',nodes:[]},
 {id:'banner',n:'Düşmüşlerin Sancağı',ic:'S_Earth',rule:'Ölen her düşman bir ruh bırakır. Ruhları harcayarak son kullandığın yeteneği taklit eden hayalet savaşçılar çağırırsın.',nodes:[]},
 {id:'gravity',n:'Yerçekimi Çekici',ic:'S_Physic',rule:'Düşmanları ön ve arka sıra arasında itip çekersin. Birbirine çarptırdıkların çarpışma hasarı alır; üst üste yığılanlar birlikte ezilir.',nodes:[]},
 {id:'forge',n:'Savaş Demircisi',ic:'S_Axe',rule:'Vuruşlarınla düşmandan parça koparırsın: ateş özü, buz kıymığı, kemik. Parçaları savaşın ortasında geçici bir silaha döver, özelliklerini birleştirirsin.',nodes:[]},
 {id:'curse',n:'Lanet Yutucu',ic:'S_Poison',rule:'Düşmanın ve takımının kötü etkilerini kendine çekersin. Ne kadar lanetliysen o kadar güçlüsün. Sonra lanetleri çoğaltıp geri dağıtırsın.',nodes:[]},
 {id:'intent',n:'Niyet Okuyucu',ic:'S_Buff',rule:'Düşmanın bir sonraki hamlesini görürsün. Yeteneklerin o niyete karşılık verir: saldırıyı karşılar, büyüyü böler, kaçışı keser.',nodes:[]}
];
