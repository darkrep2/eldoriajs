/* ================= ETKİNLİKLER VE HAFTALIK İÇERİK =================
   Görev Günlüğü › Etkinlikler sekmesi
   - Mevsim şenliği: gerçek takvime göre (Kış/Bahar/Yaz/Hasat); yaratıklardan Şenlik Jetonu düşer, şenlik dükkânı
   - Hafta sonu bereketi: Cumartesi-Pazar savaş tecrübesi +%50
   - Haftalık görevler: her hafta 3 büyük görev; her biri ödül, üçü birden +3 Yıldız Kristali */
SAVEF.push('wk', 'fest');
const FEST = [
  { k: 'kis', n: 'Kış Şenliği', m: [11, 0, 1], d: 'Köylerde ateşler yanıyor, ayaz yaratıkları yollara düştü.', c: '#9ad8ff', it: 'Ayaz Kralı\'nın' },
  { k: 'bahar', n: 'Bahar Bayramı', m: [2, 3, 4], d: 'Çayırlar çiçek açtı, gezgin tüccarlar şenlik jetonu topluyor.', c: '#b8f0a0', it: 'Çiçek Prensinin' },
  { k: 'yaz', n: 'Yaz Gündönümü', m: [5, 6, 7], d: 'En uzun günlerde güneş tapınaklarında ateş yakılıyor.', c: '#ffd27a', it: 'Gündönümü' },
  { k: 'hasat', n: 'Hasat Bayramı', m: [8, 9, 10], d: 'Ambarlar doldu; köylüler savaşçılara hasat payı ayırıyor.', c: '#ffb070', it: 'Hasat Beyinin' }
];
const festNow = (d) => { d = d || new Date(); return FEST.find(F => F.m.includes(d.getMonth())); };
function festEnds(d) { d = d || new Date(); const F = festNow(d); let y = d.getFullYear(), m = d.getMonth(); while (F.m.includes(m)) { m++; if (m > 11) { m = 0; y++; } } return new Date(y, m, 1); }
const isWeekend = (d) => { const w = (d || new Date()).getDay(); return w === 0 || w === 6; };
function fest() { const p = G.p, F = festNow(), y = new Date().getFullYear() + (F.k === 'kis' && new Date().getMonth() < 2 ? -1 : 0), id = F.k + y; if (!p.fest || p.fest.id !== id) p.fest = { id, kr: 0, it: 0 }; return p.fest; }
const FEST_SHOP = [['krist', 'Yıldız Kristali', 'Yoldaş çağırmak için (şenlikte 5 kez)', 25], ['dust', 'Şans Tozu', 'Güçlendirmede başarı şansı', 10], ['stone', '5 Güçlendirme Taşı', '', 8], ['gift', 'Şenlik Sandığı', 'Altın ve bölgene uygun malzemeler', 6], ['uniq', 'Şenlik eşyası', 'Bu şenliğe özel Efsanevi bir parça (bir kez)', 40]];
function festItem(p) { const F = festNow(), it = genItem(p.lvl + 2, 4, undefined, p.cls); it.name = F.it + ' ' + (it.name.split(' ').slice(-1)[0] || 'Yadigârı'); it.fest = F.k; return it; }

// ---- haftalık görevler ----
const WKP = [['kill', 'Bölge temizliği: 250 yaratık yen', 250], ['elite', 'Elit avcısı: 20 elit yen', 20], ['gather', 'Toplayıcı: 60 kez toplama yap', 60], ['craft', 'Usta işi: 15 şey üret', 15], ['puz', 'Mühür bilgesi: 4 Kadim Mühür çöz', 4], ['rift', 'Kule ve zindan: 20 kat temizle', 20], ['reac', 'Element ustası: 60 element tepkisi', 60], ['night', 'Gece nöbeti: 50 gece yaratığı yen', 50]];
function wkEnsure() { const p = G.p, w = weekNo(); if (p.wk && p.wk.w === w) return p.wk; let s = w; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const pool = WKP.slice().sort(() => rnd() - .5).slice(0, 3); p.wk = { w, list: pool.map(d => ({ k: d[0], t: d[1], n: d[2], prog: 0, done: 0, cl: 0 })), all: 0 }; return p.wk; }
function wkReward(p) { return { g: Math.round(300 + p.lvl * p.lvl * 6), s: 4, h: 6 }; }
function wkClaim(i) { const p = G.p, W = wkEnsure(), d = W.list[i]; if (!d || !d.done || d.cl) return false; d.cl = 1; const R = wkReward(p);
  p.gold += R.g; addMat('Güçlendirme Taşı', R.s); addMat('Şeref Nişanı', R.h); banner('Haftalık görev', d.t.split(':')[0] + ' · +' + fmtN(R.g) + ' altın');
  if (!W.all && W.list.every(x => x.cl)) { W.all = 1; gGrant(3, 'haftalık görevlerin hepsi'); const it = genItem(p.lvl + 1, 3, undefined, p.cls); giveItem(it); banner('Haftanın kahramanı', '+3 Yıldız Kristali · ' + it.name); }
  return true; }
{ const _da = dailyAdd; dailyAdd = function (k, n) { const r = _da.apply(this, arguments); try { const p = G.p; if (!p) return r; const W = wkEnsure();
    for (const d of W.list) if (d.k === k && !d.done) { d.prog = Math.min(d.n, d.prog + n); if (d.prog >= d.n) { d.done = 1; toast('Haftalık görev tamam: ' + d.t.split(':')[0] + ' (ödülünü Etkinlikler sekmesinden al)'); } }
    if (k === 'kill' && Math.random() < .15) { addMat('Şenlik Jetonu', 1); if (!G._fjT || Date.now() - G._fjT > 4000) { G._fjT = Date.now(); feed('<span style="color:' + festNow().c + '">❄ Şenlik Jetonu</span>'); } }
  } catch (e) {} return r; }; }
{ const _ax = addXp; addXp = function (n) { if (G.bt && n > 0 && isWeekend()) n = Math.round(n * 1.5); return _ax.call(this, n); }; }

// ---- sekme ----
function eventsHTML() { const p = G.p, F = festNow(), S = fest(), W = wkEnsure(), jt = p.mats['Şenlik Jetonu'] || 0, left = festEnds() - Date.now();
  let h = '<div class="ev-wrap"><section class="ev-fest" style="--fc:' + F.c + '"><div><h4>' + F.n + '</h4><p>' + F.d + '</p><small>Bitmesine ' + Math.ceil(left / 864e5) + ' gün · yaratıklardan Şenlik Jetonu düşer</small></div><b class="ev-jt">' + jt + '<small>jeton</small></b></section>';
  h += '<div class="ev-shop">' + FEST_SHOP.map(([k, n, d, c]) => { const lim = (k === 'krist' && S.kr >= 5) || (k === 'uniq' && S.it); return '<div class="' + (lim ? 'lim' : '') + '"><b>' + (k === 'uniq' ? F.it + ' eşyası' : n) + '</b><small>' + d + '</small><button class="btn sm' + (jt >= c && !lim ? ' gold' : '') + '" data-act="fbuy:' + k + '"' + (jt < c || lim ? ' disabled' : '') + '>' + (lim ? 'Alındı' : c + ' jeton') + '</button></div>'; }).join('') + '</div>';
  h += '<section class="ev-wkend' + (isWeekend() ? ' on' : '') + '"><b>Hafta sonu bereketi</b><span>' + (isWeekend() ? 'Şu an etkin: savaş tecrübesi +%50' : 'Cumartesi ve Pazar savaş tecrübesi +%50') + '</span></section>';
  const R = wkReward(p);
  h += '<section class="ev-wk"><h4>Haftalık Görevler <small>her görev +' + fmtN(R.g) + ' altın, ' + R.s + ' Güçlendirme Taşı, ' + R.h + ' Şeref Nişanı · üçü birden +3 Yıldız Kristali ve bir Destansı eşya</small></h4>';
  W.list.forEach((d, i) => { h += '<div class="dq' + (d.done ? ' ok' : '') + '"><b>' + (d.cl ? '✔ ' : '') + d.t + '</b><span>' + (d.done && !d.cl ? '<button class="btn sm gold" data-act="wkclaim:' + i + '">Ödülü al</button>' : d.prog + ' / ' + d.n) + '</span><i style="width:' + Math.round(d.prog / d.n * 100) + '%"></i></div>'; });
  return h + '</section>' + dailyHTML() + '</div>'; }
QTABS.push(['ev', 'Etkinlikler']); QTAB_FN.ev = eventsHTML;
{ const _a = act; act = function (a) { const [k, v] = String(a).split(':'); const p = G.p; if (!p) return _a.apply(this, arguments);
  if (k === 'wkclaim') { if (wkClaim(+v)) { sfx('fanfare-short', .5); saveGame(); refreshUI(); } return; }
  if (k === 'fbuy') { const S = FEST_SHOP.find(x => x[0] === v), F = fest(); if (!S || (p.mats['Şenlik Jetonu'] || 0) < S[3]) return;
    if (v === 'krist') { if (F.kr >= 5) return; F.kr++; gGrant(1, 'şenlik'); } else if (v === 'uniq') { if (F.it) return; F.it = 1; const it = festItem(p); giveItem(it); feed('<b style="color:#ff9a3a">⬢ ' + esc(it.name) + '</b>', 1); }
    else if (v === 'dust') addMat('Şans Tozu', 1); else if (v === 'stone') addMat('Güçlendirme Taşı', 5);
    else if (v === 'gift') { const g = Math.round(100 + p.lvl * p.lvl * 2), t = Math.min(4, Math.floor((p.lvl - 1) / 12)); p.gold += g; const m = NODEK[pick(['ore', 'herb', 'wood'])].mats[t]; addMat(m, 4); toast('Şenlik Sandığı: +' + fmtN(g) + ' altın, 4 ' + m); }
    p.mats['Şenlik Jetonu'] -= S[3]; sfx('k2:coin', .5); saveGame(); refreshUI(); return; }
  return _a.apply(this, arguments); }; }
// oyuna girişte bir kez şenlik duyurusu
setInterval(() => { try { const p = G.p; if (!p || G.scene !== 'play' || G.bt || DLG || $('pStarter') || p.lvl < 3) return; const k = new Date().toDateString(); if (G._festAnn === k) return; G._festAnn = k; const F = festNow();
  banner(F.n + ' başladı', 'Görev Günlüğü › Etkinlikler' + (isWeekend() ? ' · hafta sonu +%50 tecrübe' : '')); } catch (e) {} }, 3000);
