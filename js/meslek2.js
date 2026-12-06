/* ================= MESLEKLER II: tecrübe, tarifler, mantar, kilit ustası ================= */
// ---- meslek tecrübesi: toplama ve üretim 2,5 kat daha hızlı ilerler ----
const PROF_XP_MUL = 2.5;
{ const _px = profXp; profXp = function (k, n, label) { return _px.call(this, k, n * PROF_XP_MUL, label); }; }

// ---- usta tarifler: kademe setinin bir parçası için kalıcı nadirlik yükseltmesi ----
// derece 1 Usta (+1 nadirlik), 2 Büyük Usta (+2), 3 Mitik (Mitik garantisi). p.rcp['m'+t+'_'+slot] = derece
const RCP_RANK = [null, ['Usta', '#6aaaff', 1], ['Büyük Usta', '#c07cff', 2], ['Mitik', '#ff5ad0', 3]];
const rcpRank = (p, t, s) => { const v = p.rcp && p.rcp['m' + t + '_' + s]; return v === true ? 1 : v | 0; };
const MS_ALLSLOTS = () => MS_SLOTS.smith.concat(MS_SLOTS.jewel);
function grantRecipe(t, s, rank, src) {
  const p = G.p; p.rcp = p.rcp || {}; const id = 'm' + t + '_' + s, old = rcpRank(p, t, s);
  if (old >= rank) { const g = 60 * t * rank; p.gold += g; toast('Bu tarifi zaten biliyorsun: +' + fmtN(g) + ' altın'); return false; }
  p.rcp[id] = rank; const R = RCP_RANK[rank];
  banner('Tarif öğrenildi: ' + R[0], MS_SET[t - 1].n + ' ' + RSLOT[s] + (src ? ' · ' + src : '')); sfx('n/virix/Item2A', .5); saveGame(); return true;
}
// Mitik tarif yalnızca kademe 3 ve üstünde düşer (Mitik eşya 55. eşya seviyesinden itibaren var olabilir)
function rollRecipe(rankW, src) { const t = Math.max(1, Math.min(5, nodeTier())), s = pick(MS_ALLSLOTS()); let r = rollW(rankW) + 1; if (t < 3) r = Math.min(2, r); return grantRecipe(t, s, r, src); }
// dünyada: sandık, nadir yaratık, saha bossu, bulmaca ve bölge bossu tarif parşömeni düşürür
{ const _rd = rollDrops; rollDrops = function (f) {
  const r = _rd.apply(this, arguments);
  try { if (f && !f.added) { const d = f.d;
    if (f.boss && Math.random() < .6) rollRecipe([30, 50, 20], 'bölge bossu');
    else if (d.fb && Math.random() < .35) rollRecipe([55, 40, 5], 'saha bossu');
    else if (d.rare && Math.random() < .3) rollRecipe([70, 28, 2], 'nadir yaratık');
    else if (f.elite && Math.random() < .03) rollRecipe([95, 5, 0], 'elit yaratık'); } } catch (e) {}
  return r;
}; }
{ const _oc = openChest; openChest = function (c) { const was = G.p.opened.includes(c.id); const r = _oc.apply(this, arguments); try { if (!was && G.p.opened.includes(c.id) && !c.mimic && Math.random() < (c.gold ? .25 : .07)) rollRecipe(c.gold ? [70, 27, 3] : [90, 10, 0], 'sandık'); } catch (e) {} return r; }; }
{ const _pw = pzWin; pzWin = function () { const d = G.pz && G.pz.d; const r = _pw.apply(this, arguments); try { if (Math.random() < .12 + (d || 1) * .05) rollRecipe([75, 23, 2], 'mühür bulmacası'); } catch (e) {} return r; }; }
// tarif dükkânı (Meslekler sayfası): bulunduğun kademenin Usta tarifleri altınla, Büyük Usta tarifleri Şeref Nişanıyla
const rcpPrice = (t, rank) => rank === 1 ? Math.round(180 * t * t + 120) : 6 + t * 4;
function rcpShopHTML() {
  const p = G.p, T = nodeTier(); let h = '<p class="ms-p">Usta tarif bir set parçasını kalıcı olarak bir nadirlik yukarı taşır; Büyük Usta iki. <b style="color:#ff5ad0">Mitik</b> tarifler satılmaz: 3. kademeden itibaren bölge bossları, saha bossları ve altın sandıklardan düşer.</p>';
  for (const t of [T, T + 1].filter(x => x >= 1 && x <= 5)) {
    h += '<h5 class="ms-gh" style="--sc:' + MS_SET[t - 1].c + '">' + MS_SET[t - 1].n + ' tarifleri · Kademe ' + t + '</h5><div class="ms-grid">';
    for (const s of MS_ALLSLOTS()) { const cur = rcpRank(p, t, s);
      for (const rank of [1, 2]) { if (cur >= rank) continue; const pr = rcpPrice(t, rank), cur2 = rank === 1 ? p.gold >= pr : (p.mats['Şeref Nişanı'] || 0) >= pr, R = RCP_RANK[rank];
        h += '<button class="ms-r' + (cur2 ? ' ok' : '') + '" style="--rc:' + R[1] + '" data-act="rcpbuy:' + t + ':' + s + ':' + rank + '"' + (cur2 ? '' : ' disabled') + '>' + icoHTML(MS_GEARIC[s], 28) + '<span><b>' + R[0] + ' · ' + RSLOT[s] + '</b><small>' + (rank === 1 ? fmtN(pr) + ' altın' : pr + ' Şeref Nişanı') + '</small></span></button>'; break; } }
    h += '</div>'; }
  const known = Object.keys(p.rcp || {}).filter(k => /^m\d_/.test(k) && rcpRank(p, +k[1], k.slice(3)));
  if (known.length) h += '<h5 class="ms-gh">Bildiğin usta tarifler</h5><div class="ms-grid">' + known.map(k => { const t = +k[1], s = k.slice(3), R = RCP_RANK[rcpRank(p, t, s)]; return '<div class="ms-r" style="--rc:' + R[1] + '">' + icoHTML(MS_GEARIC[s], 28) + '<span><b>' + R[0] + ' · ' + RSLOT[s] + '</b><small>' + MS_SET[t - 1].n + '</small></span></div>'; }).join('') + '</div>';
  return h;
}
{ const _sd = msSideHTML; msSideHTML = function (prof, T) { if (T === 'rcp') return '<p class="tl-hint">Tarif dükkânında bulunduğun bölgenin ve bir sonrakinin set tarifleri satılır. Usta tarifi altınla, Büyük Usta tarifi Şeref Nişanıyla alırsın. Bir tarifi bildiğin sürece o parçayı her ürettiğinde yükseltme kalıcı olarak geçerlidir.</p>' + msSetHTML(); return _sd.apply(this, arguments); }; }
{ const _a = act; act = function (a) { const ps = String(a).split(':'); if (ps[0] === 'rcpbuy') { const p = G.p, t = +ps[1], s = ps[2], rank = +ps[3], pr = rcpPrice(t, rank);
  if (rank === 1) { if (p.gold < pr) return; p.gold -= pr; } else { if ((p.mats['Şeref Nişanı'] || 0) < pr) return; p.mats['Şeref Nişanı'] -= pr; }
  grantRecipe(t, s, rank, 'tarif dükkânı'); refreshUI(); return; } return _a.apply(this, arguments); }; }

// ---- mantar ve yabani ürün toplama: kısa toplama animasyonu, ilk seferde ne işe yaradığı ----
{ const _ue = useEvent; useEvent = function (ev) {
  if (ev && ev.k === 'mush' && !ev._ok) { if (G.gather || G.bt || G.mushG) return;
    G.mushG = { ev, t: 0, d: .9 }; sfx('k:cloth1', .3); return; }
  return _ue.apply(this, arguments);
}; }
setInterval(() => { try { const M = G.mushG; if (!M) return; const p = G.p, ev = M.ev; M.t += .1;
  if (Math.hypot(p.x - ev.x, p.y - ev.y) > 90) { G.mushG = null; toast('Toplama yarıda kaldı'); return; }
  for (let i = 0; i < 3; i++) G.parts.push({ x: ev.x + rnd(-10, 10), y: ev.y - 6, vx: rnd(-30, 30), vy: -rnd(30, 80), life: rnd(.4, .8), max: .8, col: pick(['#e8a870', '#f0d090', '#a0e070']), sz: 2 });
  if (M.t >= M.d) { G.mushG = null; _ueMushDone(ev); }
} catch (e) {} }, 100);
function _ueMushDone(ev) { ev._ok = 1; const before = Object.assign({}, G.p.mats); useEvent(ev); const got = Object.keys(G.p.mats).find(k => (G.p.mats[k] || 0) > (before[k] || 0));
  if (got && !(G.p.seenMush || {})[got]) { G.p.seenMush = G.p.seenMush || {}; G.p.seenMush[got] = 1; const uses = COOKR.filter(R => R[2][got]).map(R => R[0]).concat(RCP.filter(R => R[4] && R[4][got]).map(R => R[1])).slice(0, 4);
    banner(got, 'Aşçılık malzemesi' + (uses.length ? ': ' + uses.join(', ') : '') + ' · Zanaatkâr → Meslekler → Aşçılık'); } }
// çizim: toplanırken mantarın üstünde ilerleme halkası
{ const _de = drawEvent; drawEvent = function (c, ev, hv) { const r = _de.apply(this, arguments); try { const M = G.mushG; if (M && M.ev === ev) { c.save(); c.lineWidth = 4; c.strokeStyle = 'rgba(0,0,0,.6)'; c.beginPath(); c.arc(ev.x, ev.y - 34, 12, 0, TAU); c.stroke(); c.strokeStyle = '#e8a870'; c.beginPath(); c.arc(ev.x, ev.y - 34, 12, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, M.t / M.d)); c.stroke(); c.restore(); } } catch (e) {} return r; }; }

// ---- kilit ustası: daha avantajlı teklifler ----
LKM.push(['map', 'Hazine Haritası', null, 'Bölgedeki açılmamış 3 sandık haritada ve mini haritada işaretlenir.'],
  ['gold', 'Altın Maymuncuk', null, 'Açtığın bir sonraki sandık bir kademe daha iyi ödül verir.'],
  ['nose', 'Sandık Kokusu (30 dk)', null, 'Sandıkları 3 kat uzaktan fark edersin.']);
{ const _lp = lkPrice; lkPrice = function (it) { const L = profGet('lock').lv, z = G.Z.lv[1];
  if (it[0] === 'lesson') return Math.round(25 * Math.pow(L, 1.4)); if (it[0] === 'pick') return Math.round(30 + G.Z.lv[0] * 4); if (it[0] === 'force') return 1200;
  if (it[0] === 'map') return Math.round(60 + z * 12); if (it[0] === 'gold') return Math.round(90 + z * 15); if (it[0] === 'nose') return Math.round(40 + z * 6);
  return _lp.apply(this, arguments); }; }
{ const _a = act; act = function (a) { const s = String(a); if (s.startsWith('lkbuy:')) { const k = s.slice(6), it = LKM.find(x => x[0] === k), p = G.p;
  if (it && ['map', 'gold', 'nose'].includes(k)) { const pr = lkPrice(it); if (p.gold < pr) return; p.gold -= pr; p.chSeen = p.chSeen || {};
    if (k === 'map') { const L = G.chests.filter(c => !p.opened.includes(c.id) && !p.chSeen[c.id]).sort(() => Math.random() - .5).slice(0, 3); L.forEach(c => p.chSeen[c.id] = 1); banner('Hazine Haritası', L.length ? L.length + ' sandık haritada işaretlendi' : 'Bu bölgede gizli sandık kalmadı'); }
    if (k === 'gold') { p.goldPick = (p.goldPick || 0) + 1; toast('Altın Maymuncuk hazır: bir sonraki sandık daha iyi'); }
    if (k === 'nose') { p.chNose = (p.play || 0) + 1800; toast('Sandık Kokusu: 30 dakika'); }
    sfx('gold'); refreshUI(); saveGame(); return; } }
  return _a.apply(this, arguments); }; }
{ const _ct = chTier; chTier = function (c) { const t = _ct.apply(this, arguments); return c._gp ? Math.min(4, t + 1) : t; }; }
{ const _cd = chDone; chDone = function (c, res) { const p = G.p; if (res && res.ok && p.goldPick > 0 && !c._gp) { c._gp = 1; p.goldPick--; } return _cd.apply(this, arguments); }; }
setInterval(() => { try { const p = G.p; if (!p || !G.chests || G.bt || !(p.chNose > (p.play || 0))) return; p.chSeen = p.chSeen || {}; for (const ch of G.chests) if (!p.chSeen[ch.id] && !p.opened.includes(ch.id) && Math.hypot(p.x - ch.x, p.y - ch.y) < 690) p.chSeen[ch.id] = 1; } catch (e) {} }, 1000);
// güvenlik: sayfa çizilemezse varsayılan sekmeyle yeniden dene, boş pencere kalmasın
{ const _mr = msRender; msRender = function () { try { return _mr.apply(this, arguments); } catch (e) { console.warn('meslek sayfası', e); G.msTab = null; G.msR = null; try { return _mr.apply(this, arguments); } catch (e2) { G.msSel = 'smith'; return _mr.apply(this, arguments); } } }; }
// NPC penceresi oyun döngüsünün içinden açılır: bir hata döngüyü öldürüp oyunu dondurmasın
{ const _on = openNpc; openNpc = function () { try { return _on.apply(this, arguments); } catch (e) { console.warn('NPC penceresi açılamadı', e); try { closeAll(true); } catch (e2) {} toast('Bu pencere açılamadı'); } }; }

// ---- et: av hayvanları ve canavarlar seviyelerine göre et düşürür (aşçılığın ana malzemesi) ----
const MEAT_B = /^(wolf|boar|mudboar|bear|deer|rimehound|snake|frogman|lurker|hz_)/;
function meatFor(f) { const d = f && f.d; if (!d) return null; const b = d.b || d.base || '';
  if (/^dragon/.test(b) || /ejder|drake|wyvern/i.test(d.n)) return 'Ejder Eti';
  if (!MEAT_B.test(b) && !/kurt|domuz|ayı|geyik|tilki|yaban|av|kaplan|aslan|yılan/i.test(d.n)) return null;
  const L = f.lvl || 1; return L < 15 ? 'Av Eti' : L < 30 ? 'Yaban Bifteği' : L < 70 ? 'Canavar Eti' : 'Kadim Yaratık Eti'; }
// malzeme kaynağı listeleri et için de yaratıkları gösterir
{ const _ms = matSrcList; matSrcList = function (m) { const L = _ms.apply(this, arguments); if (L.length || !MEAT.includes(m)) return L;
  const out = []; ZONES.forEach((Z, zi) => Z.mons.forEach(k => { const d = EN[k]; if (d && meatFor({ d, lvl: Z.lv[0] }) === m) out.push([d.n.split(',')[0], zi]); })); return out; }; }
{ const _bc = besCardHTML; besCardHTML = function (k) { let h = _bc.apply(this, arguments); try { const d = EN[k], zi = ZONES.findIndex(Z => Z.mons.includes(k)), m = meatFor({ d, lvl: zi >= 0 ? ZONES[zi].lv[0] : 1 });
  if (m) h = h.replace('<h5>Ganimet</h5><div class="bcd-a">', '<h5>Ganimet</h5><div class="bcd-a"><span>' + icoHTML(matIcon(m), 20) + ' <b>' + m + '</b> · %35 şans · <i style="color:#9ad0ff;font-style:normal">meslek malzemesi: Aşçılık</i></span>'); } catch (e) {} return h; }; }
