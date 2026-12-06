/* ================= OYUN SONU: SONSUZ KULE YENİLEMESİ + BASKIN =================
   Kule
   - Haftanın Laneti: her hafta kuleye özel bir zorluk (bütün katlarda)
   - Kule Mührü: 3. kattan itibaren her kat 1, bekçi katları 3 mühür; Kule Bekçisi'nde mühür dükkânı
   - Haftalık sandıklar: o hafta ulaştığın en yüksek kata göre 5/10/20/30/50 kat ödülleri
   Baskın: Yıldız Yiyen'in Kalesi (Sv 55)
   - 4 karşılaşma sırayla: her biri adlı, mekanikli bir boss ve yardımcıları; yoldaşlarınla girersin
   - Her karşılaşma haftada bir; her boss baskın setinden (Yıldız Yiyen'in Mirası) bir parça düşürür */
SAVEF.push('twW', 'raidW');
const weekNo = () => Math.floor((Date.now() / 864e5 + 3) / 7);
const TW_CURSE = [
  ['Kızgın Kule', 'Düşmanlar +%15 saldırı', f => { f.atk = Math.round(f.atk * 1.15); }],
  ['Taş Deri', 'Düşmanlar +%20 can', f => { f.maxHp = f.hp = Math.round(f.maxHp * 1.2); }],
  ['Rüzgâr Ayak', 'Düşmanlar +4 hız', f => { f.spd += 4; }],
  ['Kırık Mühür', 'Düşmanların zayıflığı yok', f => { f.weak = []; }],
  ['Kalabalık', 'Her katta bir düşman fazla', null],
  ['Kan Bedeli', 'Katlar arasında can yenilenmez', null]
];
const twCurse = () => TW_CURSE[weekNo() % TW_CURSE.length];
const TW_MILE = [[5, 'Bronz', { g: 600, s: 3, m: 5 }], [10, 'Gümüş', { g: 1500, s: 5, m: 10, k: 1 }], [20, 'Altın', { g: 4000, s: 8, m: 20, k: 1, it: 4 }], [30, 'Mitik', { g: 8000, s: 12, m: 30, k: 2, it: 4 }], [50, 'Efsane', { g: 15000, s: 20, m: 50, k: 3, it: 5 }]];
function twW() { const p = G.p, w = weekNo(); if (!p.twW || p.twW.w !== w) p.twW = { w, best: 0, cl: {} }; return p.twW; }
{ const _am = riftApplyMods; riftApplyMods = function (foes) { const r = _am.apply(this, arguments); try { const R = G.rift; if (R && R.kind === 'tw') { const C = twCurse(); if (C[2]) for (const f of foes) C[2](f); } } catch (e) {} return r; }; }
{ const _rn = riftNext; riftNext = function () { const r = _rn.apply(this, arguments); try { const R = G.rift; if (R && R.kind === 'tw' && twCurse()[0] === 'Kalabalık' && R.grp && !R.grp[0].rboss) R.grp.push({ type: R.grp[R.grp.length - 1].type, lvl: R.lv, elite: false }); } catch (e) {} return r; }; }
{ const _rr = riftReward; riftReward = function () { const out = _rr.apply(this, arguments);
  try { const R = G.rift; if (R && R.kind === 'tw') { const W = twW(); if (R.floor > W.best) W.best = R.floor; const m = R.floor >= 3 ? (R.grp[0].rboss ? 3 : 1) : 0; if (m) { addMat('Kule Mührü', m); out.push(m + ' Kule Mührü'); }
    if (twCurse()[0] === 'Kan Bedeli') G._twNoHeal = 1; } } catch (e) {} return out; }; }
{ const _aw = riftAfterWin; riftAfterWin = function () { const p = G.p, hp0 = p.hp; const r = _aw.apply(this, arguments); if (G._twNoHeal) { p.hp = hp0; G._twNoHeal = 0; } return r; }; }

// ---- kule mühür dükkânı ----
const TW_SHOP = [['set', 'Kule Seti parçası', 'Kahramanlık kalitesinde, Kule setinden rastgele bir parça', 30], ['krist', 'Yıldız Kristali', 'Yoldaş çağırmak için (haftada 3)', 20], ['dust', 'Şans Tozu', 'Güçlendirmede başarı şansı', 8], ['stone', '5 Güçlendirme Taşı', '', 6]];
function twSetItem(p) { const it = genItem(Math.max(p.lvl, 40) + 2, rollW([0, 0, 0, 50, 42, 8]), undefined, p.cls); delete it.set; makeDset(it, 200 + Math.min(2, Math.floor((p.lvl - 40) / 20))); return it; }
{ const _ds = dsetOf; dsetOf = function (zi) { if (zi >= 200 && zi < 300) { const t = zi - 200, b = _ds(11).b; return { n: 'Kule ' + ['Bekçisi', 'Lordu', 'Efendisi'][t] + ' Seti', b: b.map(([k, v]) => [k, +(v * (1.5 + t * .2)).toFixed(3)]) }; }
  if (zi >= 300) { const b = _ds(23).b; return { n: 'Yıldız Yiyen\'in Mirası', b: b.map(([k, v]) => [k, +(v * 1.9).toFixed(3)]) }; } return _ds.apply(this, arguments); }; }

// ---- baskın ----
const RAID_LV = 55;
const RAID = [
  { id: 'r1', n: 'Gözcü Vel\'Kar', t: 'Kalenin kapısını bekleyen kıyamet şövalyesi', base: 'velthuzar', mech: ['shield', 'reflect'], hp: 1.5, adds: 2 },
  { id: 'r2', n: 'Gölge İkizleri', t: 'Birbirlerinin gölgesinde yaşayan iki karanlık', base: 'umbraxis', mech: ['enrage'], hp: 1.0, twin: 1, adds: 0 },
  { id: 'r3', n: 'Sınır Dokuyucu', t: 'Gerçekliğin kenarını ören örümcek kraliçe', base: 'xalatath', mech: ['charger', 'shield'], hp: 1.6, adds: 2 },
  { id: 'r4', n: 'Azhrakal\'ın Yankısı', t: 'Yıldız Yiyen\'in bu dünyada kalan son parçası', base: 'azhrakal', mech: ['enrage', 'reflect', 'charger'], hp: 2.0, adds: 2 }
];
function raidW() { const p = G.p, w = weekNo(); if (!p.raidW || p.raidW.w !== w) p.raidW = { w, k: {} }; return p.raidW; }
function raidStart(i) {
  const p = G.p, R = RAID[i], W = raidW(); if (p.lvl < RAID_LV || W.k[R.id] || (i > 0 && !W.k[RAID[i - 1].id])) return;
  const lv = Math.max(RAID_LV, p.lvl) + 3, key = 'raid_' + R.id, B = EN[R.base]; EN[key] = Object.assign({}, B, { n: R.n + ', ' + R.t, mech: R.mech.filter(k => MECH[k]), hp: (B.hp || 1) * R.hp, raid: 1 });
  const grp = [{ type: key, lvl: lv, elite: false }]; if (R.twin) grp.push({ type: key, lvl: lv, elite: false });
  const mm = (B.mm || ZONES[ZONES.length - 1].mons).slice(); for (let k = 0; k < R.adds; k++) grp.push({ type: pick(mm), lvl: lv - 1, elite: true });
  G.raid = { i }; closeAll(); banner('⚔ ' + R.n, R.t); const e = makeMapEnemy(key, p.x + 80, p.y, lv, false); e.custom = grp; e.duel = 1; e.bg = 'void';
  setTimeout(() => startBattle(e, 'player'), G.testFast ? 0 : 900);
}
function raidWin(i) { const p = G.p, R = RAID[i], W = raidW(); W.k[R.id] = 1; const lv = Math.max(RAID_LV, p.lvl) + 3;
  const it = genItem(lv, rollW([0, 0, 0, 30, 55, 15]), undefined, p.cls); delete it.set; makeDset(it, 300); giveItem(it);
  addMat('Kule Mührü', 10); addMat('Şeref Nişanı', 10); p.gold += 3000 + lv * 80; if (i === RAID.length - 1) { gGrant(3, 'baskın'); addMat('Şans Tozu', 3); }
  feed('<b style="color:#ff8a6a">☠ ' + R.n + ' düştü:</b> <span style="color:' + RAR[it.rar].c + '">' + esc(it.name) + '</span> · 10 Kule Mührü · 10 Şeref Nişanı', 1);
  banner(i === RAID.length - 1 ? 'Baskın tamamlandı!' : R.n + ' yenildi', i === RAID.length - 1 ? 'Yıldız Yiyen\'in Kalesi bu hafta temizlendi' : 'Sıradaki: ' + RAID[i + 1].n); saveGame(); }
{ const _eb = endBattle; endBattle = async function (r) { const RD = G.raid; const res = await _eb.apply(this, arguments); try { if (RD) { G.raid = null; if (r === 'win') raidWin(RD.i); } } catch (e) { console.warn(e); } return res; }; }

// ---- Kule Bekçisi penceresi ----
function endgameHTML() {
  const p = G.p, W = twW(), C = twCurse(), M = p.mats['Kule Mührü'] || 0, RW = raidW();
  let h = '<div class="rcard eg"><h4>☠ Haftanın Laneti: ' + C[0] + '</h4><p class="mt">' + C[1] + ' · her pazartesi değişir</p><div class="eg-mile">' + TW_MILE.map(([f, n, rw]) => { const ok = W.best >= f, got = W.cl[f];
    return '<div class="' + (got ? 'got' : ok ? 'ok' : '') + '"><b>' + f + '. kat</b><small>' + n + ' sandık</small>' + (got ? '<i>Alındı</i>' : ok ? '<button class="btn sm gold" data-act="twclaim:' + f + '">Al</button>' : '<i>' + W.best + ' / ' + f + '</i>') + '</div>'; }).join('') + '</div><p class="mt small">Bu hafta en yüksek kat: <b>' + W.best + '</b></p></div>';
  h += '<div class="rcard eg"><h4>♜ Kule Mührü Dükkânı <small>' + M + ' mühür</small></h4><div class="eg-shop">' + TW_SHOP.map(([k, n, d, c]) => '<div><b>' + n + '</b>' + (d ? '<small>' + d + '</small>' : '') + '<button class="btn sm" data-act="twbuy:' + k + '"' + (M < c ? ' disabled' : '') + '>' + c + ' mühür</button></div>').join('') + '</div></div>';
  h += '<div class="rcard raid"><h4>⚔ Baskın: Yıldız Yiyen\'in Kalesi</h4><p class="mt">Dört karşılaşma, sırayla. Her biri haftada bir. Yoldaşlarınla girersin; her boss Yıldız Yiyen\'in Mirası setinden bir parça düşürür.</p>';
  if (p.lvl < RAID_LV) h += '<p><button class="btn" disabled>Sv ' + RAID_LV + '\'te açılır</button></p>';
  else h += '<div class="raid-list">' + RAID.map((R, i) => { const dn = RW.k[R.id], open = !dn && (i === 0 || RW.k[RAID[i - 1].id]);
    return '<div class="' + (dn ? 'dn' : open ? 'op' : 'lk') + '"><b>' + (i + 1) + '. ' + R.n + '</b><small>' + R.t + ' · ' + R.mech.filter(k => MECH[k]).map(k => MECH[k].ic + ' ' + MECH[k].n).join(', ') + '</small>' + (dn ? '<i>Bu hafta yenildi</i>' : open ? '<button class="btn sm red" data-act="raid:' + i + '">Saldır</button>' : '<i>🔒</i>') + '</div>'; }).join('') + '</div>';
  return h + '</div>';
}
{ const _rh = riftHTML; riftHTML = function () { const h = _rh.apply(this, arguments); try { return h + endgameHTML(); } catch (e) { return h; } }; }
{ const _a = act; act = function (a) { const [k, v] = String(a).split(':'); const p = G.p;
  if (k === 'twclaim') { const W = twW(), f = +v, M = TW_MILE.find(x => x[0] === f); if (!M || W.best < f || W.cl[f]) return; W.cl[f] = 1; const R = M[2]; p.gold += R.g; addMat('Güçlendirme Taşı', R.s); addMat('Kule Mührü', R.m); if (R.k) gGrant(R.k, 'kule haftalık');
    let msg = '+' + fmtN(R.g) + ' altın · ' + R.s + ' Güçlendirme Taşı · ' + R.m + ' Kule Mührü'; if (R.it) { const it = genItem(Math.max(p.lvl, 40) + 2, R.it, undefined, p.cls); giveItem(it); msg += ' · ' + it.name; }
    banner(M[1] + ' kule sandığı', msg); sfx('fanfare-short', .5); openNpc(riftNpc()); saveGame(); return; }
  if (k === 'twbuy') { const S = TW_SHOP.find(x => x[0] === v); if (!S || (p.mats['Kule Mührü'] || 0) < S[3]) return; const W = twW();
    if (v === 'krist') { W.kr = W.kr || 0; if (W.kr >= 3) { toast('Bu hafta en fazla 3 kristal'); return; } W.kr++; gGrant(1, 'kule dükkânı'); }
    if (v === 'set') { const it = twSetItem(p); giveItem(it); feed('<b style="color:#3ff0c8">⬢ ' + esc(it.name) + '</b>', 1); }
    if (v === 'dust') addMat('Şans Tozu', 1); if (v === 'stone') addMat('Güçlendirme Taşı', 5);
    p.mats['Kule Mührü'] -= S[3]; sfx('k2:coin', .5); openNpc(riftNpc()); saveGame(); return; }
  if (k === 'raid') { raidStart(+v); return; }
  return _a.apply(this, arguments); }; }
