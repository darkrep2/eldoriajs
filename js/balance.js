/* ================= DENGE =================
   Hedefler (WoW benzeri; kahraman kendi seviyesinde, "Kaliteli" eşyayla, iksirsiz, tek başına):
   - aynı seviyede tek düşman: ~4 tur, canın %25-40'ı gider
   - iki düşman: hep kazanılır, canın %50-65'i gider · üç düşman: riskli, canın ~%60-85'i
   - 3 seviye yukarıdaki tek düşman: canın %50-65'i · seviye farkı başına ±%5 hasar, düşük seviyeli %4 daha sık ıskalar
   - bölgeler 10 seviyelik ve örtüşen (Yeşilvadi 1-10, Fısıltılı Orman 5-14 …); yalnız kasarak seviye başına ~12 (Sv 1) … ~30 (Sv 100) düşman, görevler ayrıca verir
   Ölçüm aracı: /home/claude/tools/balance.js (gerçek savaş motorunu otomatik oynatır).
   Diğer düğmeler: LVDIFF ve PACK (battle.js), FOE_ATK ve goldFor (characters.js), ZONE_SPAN (world.js), xpFor sarmalayıcısı (battle.js). */

// tek başına ölçülünce aykırı çıkan yaratıklar: [saldırı, can] çarpanı
const FOE_TUNE = {
  'Taş Golem': [1, .7], 'Çamurtoynak': [1, .8], 'Kırmızı Dev Yengeç': [.85, .8], 'Taş Gargoyl': [.85, .85], 'Sonun Habercisi': [.7, .85],
  'Hiçlik Ejderi': [.72, 1], 'Kızıl Yavru Ejder': [.8, 1], 'Genç Grifon': [.8, 1], 'Kemik Rahip': [.82, 1], 'Bataklık Şamanı': [.85, 1],
  'Dalgapul Naga': [.85, 1], 'Gece Suikastçısı': [.85, 1], 'Gölge Örümceği': [.85, 1], 'Ejderkanı Savaşçı': [.88, 1], 'Hiçlik Yürüyücüsü': [.85, 1],
  'Yıldızsız Gölge': [.85, 1], 'Kara Cüce Haydut': [.9, 1], 'Magma Golemi': [.9, 1], 'Mezar Fısıltıcısı Nekromans': [.9, 1],
};
for (const k in EN) { const d = EN[k], t = d && FOE_TUNE[d.n]; if (t && !d._tuned) { d._tuned = 1; d.atk = +((d.atk || 1) * t[0]).toFixed(3); d.hp = +((d.hp || 1) * t[1]).toFixed(3); } }
