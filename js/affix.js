/* ================= EŞYA ÖZELLİKLERİ ÇEŞİTLİLİĞİ =================
   - 8 yeni efsanevi etki (toplam 24)
   - Destansı eşyalar küçük bir özellik taşır (etkinin yarı gücü), Mitik eşyalar iki farklı etki taşır
   - Etki seçimi tekrar etmez: kuşandığın ve son düşen eşyalardaki etkiler daha az çıkar
   - Set eşyaları: her bölgenin kendi seti düşer (bkz. dropset), 2 ve 4 parçada bonus */
Object.assign(LEGFX, {
  thorns: { n: 'Diken Zırh', d: v => 'Sana vuran düşman aldığın hasarın %' + Math.round(v * 100) + '\'ini geri alır.', v: .3 },
  bleed: { n: 'Kan Akıtan', d: v => 'Saldırıların %' + Math.round(v * 100) + ' ihtimalle kanatır.', v: .3 },
  shock: { n: 'Sarsıcı Darbe', d: v => 'Kritik vuruşlar %' + Math.round(v * 100) + ' ihtimalle sersemletir.', v: .35 },
  chill: { n: 'Ayaz Dokunuşu', d: v => 'Saldırıların %' + Math.round(v * 100) + ' ihtimalle yavaşlatır.', v: .3 },
  spring: { n: 'Yaşam Pınarı', d: v => 'Her turunun başında canının %' + (v * 100).toFixed(1) + '\'i yenilenir.', v: .035 },
  ward: { n: 'Koruma Mührü', d: v => 'Savaşın ilk ' + Math.max(1, Math.round(v * 10)) + ' turu kalkanla başlarsın.', v: .3 },
  sunder: { n: 'Zırh Kıran', d: v => 'Saldırıların %' + Math.round(v * 100) + ' ihtimalle düşmanın savunmasını kırar.', v: .3 },
  hunt: { n: 'Avcı İçgüdüsü', d: v => 'Durum etkisi taşıyan düşmanlara +%' + Math.round(v * 100) + ' hasar.', v: .3 }
});
Object.assign(LEGCAP, { thorns: .35, bleed: .3, shock: .35, chill: .3, spring: .04, ward: .4, sunder: .3, hunt: .3 });
LEGK.length = 0; LEGK.push(...Object.keys(LEGFX));

// tekrar etmeyen seçim: kuşanılan ve son düşen etkiler ağırlıkça cezalandırılır
function pickUq(not) {
  const p = G.p, own = {}; if (p) { for (const s of SLOTS) { const it = p.eq && p.eq[s]; if (it) { if (it.uq) own[it.uq] = 1; if (it.uq2) own[it.uq2] = 1; } } (p.uqRecent || []).forEach(k => own[k] = (own[k] || 0) + 1); }
  const L = LEGK.filter(k => k !== not), w = L.map(k => own[k] ? .15 / own[k] : 1), k = L[rollW(w)];
  if (p) { p.uqRecent = (p.uqRecent || []).concat([k]).slice(-8); }
  return k;
}
{ const _g = genItem; genItem = function (ilvl, rar, slot, cls, opt) {
  const it = _g.apply(this, arguments);
  try {
    if (it.rar >= 4) it.uq = pickUq();
    if (it.rar >= 5) it.uq2 = pickUq(it.uq);
    if (it.rar === 3 && !it.uq) { it.uq = pickUq(); it.minor = 1; }
  } catch (e) {}
  return it;
}; }
const uqVal = (it, k) => { const L = LEGFX[k]; if (!L) return 0; const base = legVal(Object.assign({}, it, { uq: k })); return +Math.min(LEGCAP[k] != null ? LEGCAP[k] : 9, base * (it.minor ? .5 : 1) * (k === it.uq2 ? .7 : 1)).toFixed(3); };
legLine = function (it) {
  const ln = (k, tag) => { const L = LEGFX[k]; return L ? '<div class="tleg' + (it.minor ? ' minor' : '') + '"><b>' + (it.minor ? '◇ ' : '✦ ') + L.n + '</b>' + (tag ? ' <small>' + tag + '</small>' : '') + ' — ' + L.d(uqVal(it, k)) + '</div>' : ''; };
  return ln(it.uq, it.minor ? 'destansı özellik' : '') + (it.uq2 ? ln(it.uq2, 'mitik') : '');
};
{ const _r = recalc; recalc = function (p) {
  const r = _r.apply(this, arguments);
  try { if (p && p.eq) { const L = {}; for (const s of SLOTS) { const it = p.eq[s]; if (!it || broken(it)) continue; for (const k of [it.uq, it.uq2]) if (k && (k !== 'phoenix' && k !== 'rage' || !it.minor)) L[k] = (L[k] || 0) + uqVal(it, k); }
    for (const k in L) if (LEGCAP[k] != null) L[k] = Math.min(L[k], LEGCAP[k]); p.lfx = L; } } catch (e) {}
  return r;
}; }

// yeni etkilerin savaş karşılıkları
{ const _ah = mechAfterHit; mechAfterHit = async function (u, t, r, el) {
  const res = await _ah.apply(this, arguments);
  try { const LX = G.p && G.p.lfx; if (LX && r && r.d > 0) {
    if (u.isP && t.side === 'e' && t.hp > 0) {
      if (LX.bleed && Math.random() < LX.bleed) applySt(t, { st: [['bleed', 1, 3]] }, u);
      if (LX.chill && Math.random() < LX.chill) applySt(t, { st: [['slow', 1, 2]] }, u);
      if (LX.sunder && Math.random() < LX.sunder) applySt(t, { st: [['defdn', 1, 2]] }, u);
      if (LX.shock && r.crit && Math.random() < LX.shock && !t.boss) { applySt(t, { st: [['stun', 1, 1]] }, u); popup(t, 'Sarsıldı', '#ffe24a', 14); }
    }
    if (t.isP && u.side === 'e' && u.alive && LX.thorns) { const rd = Math.max(1, Math.round(r.d * LX.thorns)); u.hp = Math.max(1, u.hp - rd); popup(u, '✦ -' + rd, '#c8e08a', 14); }
  } } catch (e) {}
  return res;
}; }
{ const _mt = mechTurn; mechTurn = async function (u) {
  try { const LX = G.p && G.p.lfx; if (u && u.isP && LX && LX.spring && u.hp < u.maxHp && u.alive) { const h = Math.round(u.maxHp * LX.spring); u.hp = Math.min(u.maxHp, u.hp + h); popup(u, '+' + h, '#6cf08a', 13); } } catch (e) {}
  return _mt.apply(this, arguments);
}; }
{ const _ch = calcHit; calcHit = function (a, t, spec, el) {
  const r = _ch.apply(this, arguments);
  try { const LX = G.p && G.p.lfx; if (a && a.isP && LX && LX.hunt && r && r.d > 0 && t && t.st && Object.keys(t.st).some(k => ST[k] && (ST[k].dot || ST[k].skip || /dn$|slow|blind/.test(k)))) r.d = Math.round(r.d * (1 + LX.hunt)); } catch (e) {}
  return r;
}; }
{ const _sb = startBattle; startBattle = async function () {
  const r = await _sb.apply(this, arguments);
  try { const LX = G.p && G.p.lfx, bt = G.bt; if (LX && LX.ward && bt) { const h = (bt.heroes || bt.party || []).find(x => x.isP); if (h) h.st.shield = Math.max(h.st.shield || 0, Math.max(1, Math.round(LX.ward * 10))); } } catch (e) {}
  return r;
}; }

// ---- bölge setleri: her bölgenin kendi seti düşer; 2, 4 ve 6 parçada bonus ----
const DSET_N = ['Çayır Bekçisi', 'Fısıltı Avcısı', 'Mağara Kurdu', 'Bataklık Gölgesi', 'Kum Fırtınası', 'Kristal Nöbetçi', 'Buzul Yemini', 'Kül Lordu', 'Fırtına Kartalı', 'Kadim Kök', 'Hiçlik Yürüyücüsü', 'Ejder Kanı'];
const DSET_B = [
  [['atk', .05], ['hp', .08], ['crit', 4]], [['hp', .07], ['def', .1], ['life', 2]], [['crit', 3], ['critd', 12], ['atk', .06]], [['eva', 3], ['spd', 2], ['crit', 4]],
  [['def', .08], ['hp', .1], ['atk', .05]], [['mp', .12], ['atk', .06], ['critd', 15]], [['hp', .1], ['eva', 4], ['def', .1]], [['atk', .07], ['life', 2], ['crit', 5]],
  [['spd', 2], ['atk', .06], ['critd', 18]], [['hp', .12], ['def', .12], ['spd', 2]], [['crit', 4], ['eva', 4], ['atk', .08]], [['atk', .08], ['hp', .1], ['critd', 20]]
];
const dsetOf = zi => { const i = zi % DSET_N.length, s = 1 + Math.floor(zi / DSET_N.length) * .5; return { n: DSET_N[i], b: DSET_B[i].map(([k, v]) => [k, +(v * s).toFixed(3)]) }; };
const dsetTxt = ([k, v]) => '+' + (k === 'spd' ? v : ['crit', 'critd', 'eva', 'life'].includes(k) ? '%' + v : '%' + Math.round(v * 100)) + ' ' + STN[k];
function dsetCount(p) { const c = {}; for (const s of SLOTS) { const it = p.eq && p.eq[s]; if (it && it.dset != null && !broken(it)) c[it.dset] = (c[it.dset] || 0) + 1; } return c; }
{ const _r = recalc; recalc = function (p) {
  const r = _r.apply(this, arguments);
  try { const c = dsetCount(p); for (const z in c) { const S = dsetOf(+z); S.b.forEach(([k, v], i) => { if (c[z] >= [2, 4, 6][i]) { const b = {}; b[k] = v; applyBonus(p, b); } }); } } catch (e) {}
  return r;
}; }
{ const _t = itemTipHTML; itemTipHTML = function (it) {
  let h = _t.apply(this, arguments);
  try { if (it && it.dset != null) { const S = dsetOf(it.dset), n = (dsetCount(G.p)[it.dset] || 0);
    const x = '<div class="tset"><b>⬢ ' + S.n + ' Seti</b> <small>' + n + '/6 kuşanılı</small>' + S.b.map((b, i) => '<div class="' + (n >= [2, 4, 6][i] ? 'on' : 'off') + '">' + [2, 4, 6][i] + ' parça: ' + dsetTxt(b) + '</div>').join('') + '</div>';
    h = h.includes('<div class="mt tval">') ? h.replace('<div class="mt tval">', x + '<div class="mt tval">') : h + x; } } catch (e) {}
  return h;
}; }
function makeDset(it, zi) { if (!it || it.dset != null || it.set || it.crafted) return; it.dset = zi; const S = dsetOf(zi); it.name = S.n + ' ' + (RSLOT[it.slot] || it.slot); }
{ const _rd = rollDrops; rollDrops = function (f) {
  const out = _rd.apply(this, arguments);
  try { if (f && !f.added && Array.isArray(out)) { const ch = f.boss || (f.d && f.d.wb) ? .45 : f.d && (f.d.fb || f.d.rare) ? .3 : f.elite ? .15 : .1;
    for (const it of out) if (it && it.slot && it.rar >= 2 && Math.random() < ch) makeDset(it, G.zi); } } catch (e) {}
  return out;
}; }
