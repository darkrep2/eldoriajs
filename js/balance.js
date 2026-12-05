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
  'Yıldızsız Gölge': [.85, 1], 'Hiçlik Büyücüsü': [.6, 1], 'Kara Cüce Haydut': [.9, 1], 'Magma Golemi': [.9, 1], 'Mezar Fısıltıcısı Nekromans': [.9, 1],
};
for (const k in EN) { const d = EN[k], t = d && FOE_TUNE[d.n]; if (t && !d._tuned) { d._tuned = 1; d.atk = +((d.atk || 1) * t[0]).toFixed(3); d.hp = +((d.hp || 1) * t[1]).toFixed(3); } }

/* ================= SEVİYE ATLAMA (WoW gibi) =================
   - Aynı seviyedeki düşman: yalnız kasarak seviye başına ~12 (Sv 1) … ~30 (Sv 100) düşman; görevler büyük paylar verir
   - Yüksek seviyeli düşman seviye başına %5 fazla (en fazla +%20); düşük seviyeli olan "sıfır fark" eşiğine göre azalır
   - Gri düşmanlar (çok düşük seviye) tecrübe vermez; renkler: kırmızı +5, turuncu +3, sarı ±2, yeşil, gri
   - Elit ×2, nadir ×5; dinlenmiş tecrübe öldürmelerde iki kat verir (kampta/kasabada ve oyun kapalıyken birikir) */
const XP_K = L => 12 + .18 * L;
// WoW'un "sıfır fark" tablosu (Sv 60 üstü her 10 seviyede +1)
// bölgeler 9 seviye geniş: kendinden 5 seviye düşük yaratık gri (tecrübe yok), arası kademeli azalır
const zeroDiff = L => 6;
// bu seviye ve altındaki düşmanlar gri: tecrübe vermez
const grayLv = L => L <= 5 ? 0 : L - 5;
// görev tecrübesi: görevin çok üstüne çıktıysan azalır (WoW gibi)
const qXpMul = q => { const d = (G.p ? G.p.lvl : 1) - (q.lv || 1); return d <= 2 ? 1 : d === 3 ? .8 : d === 4 ? .6 : d === 5 ? .4 : .15; };
const qXpAmt = q => Math.round(need(q.lv) * q.xpf * qXpMul(q));
xpFor = function (d, L, elite, pl) {
  pl = pl || L; if (L <= grayLv(pl)) return 0;
  let x = need(pl) / XP_K(pl) * (d && d.xp || 1);
  x *= L >= pl ? 1 + .05 * Math.min(4, L - pl) : Math.max(0, 1 - (pl - L) / zeroDiff(pl));
  x *= (elite ? 2 : 1) * (d && d.rare ? 5 : 1) * (d && d.fb ? 6 : 1) * (d && d.boss ? 3 : 1);
  return Math.max(1, Math.round(x));
};
lvlCol = function (L) { const p = G.p; if (!p) return '#f6ecd0'; const d = L - p.lvl; return d >= 5 ? '#ff4a3a' : d >= 3 ? '#ff9a2a' : d >= -2 ? '#ffe14a' : L > grayLv(p.lvl) ? '#6fdc6f' : '#9a9a9a'; };

// dinlenmiş tecrübe: kampta/kasabada her 10 saniyede seviyenin %1'i, oyun kapalıyken dakikada %0.5; en fazla 1.5 seviye
const RESTED_CAP = 1.5;
function restedAdd(p, f) { if (p.lvl >= MAXLV) return; p.rested = Math.min(need(p.lvl) * RESTED_CAP, (p.rested || 0) + need(p.lvl) * f); }
{ let acc = 0; setInterval(() => { try { const p = G.p; if (!p || G.scene !== 'play' || G.bt) return; if (inSafe(p)) { acc += 1; if (acc >= 10) { acc = 0; restedAdd(p, .01); } } } catch (e) {} }, 1000); }
// öldürme tecrübesi dinlenmişse iki katına çıkar (dinlenmiş havuzdan düşer)
function restedBonus(xp) { const p = G.p, b = Math.min(xp, Math.round(p.rested || 0)); if (b > 0) p.rested -= b; return b; }
// öldürünce düşmanın üstünde "+tecrübe"
{ const _ku = killUnit; killUnit = async function (u) {
  const r = await _ku.apply(this, arguments);
  try { if (u.side === 'e' && !u.alive && G.p) { const x = Math.round(xpFor(u.d, u.lvl, u.elite, G.p.lvl) * (u.added ? .35 : 1)); if (x > 0) txt(unitX(u), unitY(u) - unitH(u) - 30, '+' + fmtN(x) + ' TP', '#c890ff', 15); } } catch (e) {}
  return r;
}; }

// ---- ilk seviyeler: yeni başlayan kahraman yalnız düz vuruşla dövüşür ----
// grup sınırı: Sv1-2 en çok 2, Sv3-4 en çok 3 düşman; düşük seviyeli düşmanlar biraz yumuşak (Sv6'da fark kapanır)
const packCap = () => { const L = (G.p && G.p.lvl) || 1; return L <= 2 ? 2 : L <= 4 ? 3 : 4; };
{ const _fs = foeStats; foeStats = function (d, L, elite) {
  const s = _fs.apply(this, arguments); if (L >= 6 || d.boss) return s;
  const k = L - 1; return Object.assign({}, s, { atk: Math.round(s.atk * (.7 + .06 * k)), maxHp: Math.round(s.maxHp * (.85 + .03 * k)) });
}; }
