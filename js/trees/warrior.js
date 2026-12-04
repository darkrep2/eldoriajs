/* ================= SAVAŞÇI — 10 yetenek ağacı =================
   Oyuncu bir ağacı tamamen doldurur, ikinci bir ağaçtan birkaç düğüm alır.
   Düğüm biçimi ve etkiler: js/skills.js ve js/mechanics.js başındaki açıklamalar. */
TREES.warrior=[
 {id:'wound',n:'Yara Haritacısı',ic:'S_Sword',
  rule:'Vuruşların düşmanın başına, koluna, bacağına ya da gövdesine yara açar. Aynı bölgeye üçüncü yara o bölgeyi kırar: kolu kırık düşman zayıf vurur, bacağı kırık olan sırasını kaçırır, başı kırık olan yetenek kullanamaz. Dört bölge kırılınca infaz açılır.',
  intro:'',combo:'',nodes:[]},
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
