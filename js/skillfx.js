/* ================= YETENEK KOREOGRAFİSİ =================
   Her aktif yetenek kendi hareketini oynar: kahraman hedefe atılır, sıçrar ya da içinden geçer; vuruşlar
   bölgeye çizilen kesikler, şok dalgaları ve kıvılcımlarla görünür. Tarif (runRecipe) bu hareketin
   ortasında çalışır; doSpec u._chor varken kendi ileri-geri yürüyüşünü yapmaz, vuruş görselini buraya bırakır.
   Yeni yetenek: düğüme anim:'ad' yaz ya da SKANIM_ID'ye ekle. */

// ---- çizim türleri (render.js içindeki efekt döngüsü SKFX[f.k] varsa onu çağırır) ----
const SKFX = {};
// parlak kesik çizgisi: önce uzar, sonra söner
SKFX.cut = (c, f, k) => {
  const g = Math.min(1, k * 5), a = 1 - Math.max(0, (k - .2) / .8), L = f.len * g, dx = Math.cos(f.ang) * L / 2, dy = Math.sin(f.ang) * L / 2;
  c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = a; c.lineCap = 'round';
  c.strokeStyle = f.col; c.lineWidth = f.w * 2.4; c.shadowColor = f.col; c.shadowBlur = 16;
  c.beginPath(); c.moveTo(f.x - dx, f.y - dy); c.lineTo(f.x + dx, f.y + dy); c.stroke();
  c.strokeStyle = '#fff'; c.lineWidth = f.w * .7; c.shadowBlur = 0; c.stroke(); c.restore();
};
// hedef kilidi: daralan halka ve dönen dört çentik
SKFX.mark = (c, f, k) => {
  const r = f.r * (1.9 - k * .9), a = k < .75 ? 1 : (1 - k) * 4;
  c.save(); c.globalAlpha = a; c.strokeStyle = f.col; c.lineWidth = 2; c.beginPath(); c.arc(f.x, f.y, r, 0, TAU); c.stroke();
  for (let i = 0; i < 4; i++) { const an = i * Math.PI / 2 + k * 2; c.beginPath(); c.moveTo(f.x + Math.cos(an) * r * .55, f.y + Math.sin(an) * r * .55); c.lineTo(f.x + Math.cos(an) * r * 1.3, f.y + Math.sin(an) * r * 1.3); c.stroke(); }
  c.restore();
};
// yerde yayılan şok dalgası
SKFX.shock = (c, f, k) => {
  c.save(); c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 2; i++) { const kk = Math.max(0, k - i * .18), R = f.r * kk; c.globalAlpha = (1 - kk) * .9; c.strokeStyle = f.col; c.lineWidth = 7 * (1 - kk) + 1; c.beginPath(); c.ellipse(f.x, f.y, R, R * .3, 0, 0, TAU); c.stroke(); }
  c.restore();
};
// hızlı hareketin ardında kalan gölge
SKFX.ghost = (c, f, k) => { drawChar(c, f.ch, f.anim, 3, f.fr, f.x, f.y, 2, { alpha: (1 - k) * .4 }); };

// ---- yardımcılar ----
const fxp = o => { if (G.bt) G.bt.fx.push(Object.assign({ t: 0 }, o, { dur: (o.dur || .4) / (G.speed || 1) })); };
function ghost(u) { const fr = heroFrame(u); fxp({ k: 'ghost', ch: u.ch, anim: fr.anim, fr: fr.f, x: unitX(u), y: unitY(u), dur: .3 }); }
const frontOx = (u, t, gap) => (unitX(t) - u.x) - (gap ?? 95);
const midOx = (u, ts) => Math.min(...ts.map(unitX)) - u.x - 90;
async function dashTo(u, ox, oy, ms) {
  setAnim(u, 'walk', .25, true);
  const tw = Promise.all([tween(u, 'ox', ox, ms), tween(u, 'oy', oy || 0, ms)]);
  for (let i = 0; i < 4; i++) { ghost(u); await wait(ms / 4); }
  await tw;
}
async function leapTo(u, ox, h, ms) {
  setAnim(u, 'walk', .3, true); ghost(u);
  const arc = tween(u, 'oy', -h, ms * .5).then(() => tween(u, 'oy', 0, ms * .5));
  const mv = tween(u, 'ox', ox, ms); await wait(ms * .5); ghost(u); await Promise.all([arc, mv]);
}
async function goHome(u) { setAnim(u, 'walk', .3, true); await Promise.all([tween(u, 'ox', 0, 260), tween(u, 'oy', 0, 260)]); u.anim = null; }
function cutAt(x, y, ang, len, col, w) { fxp({ k: 'cut', x, y, ang, len, col: col || '#ff4a8a', w: w || 3, dur: .45 }); }
function markAt(x, y, col, r) { fxp({ k: 'mark', x, y, col: col || '#3ff0c8', r: r || 16, dur: .5 }); }
function shockAt(x, y, r, col) { fxp({ k: 'shock', x, y, r: r || 120, col: col || '#3ff0c8', dur: .55 }); }
const tSize = t => t.side === 'e' ? Math.max(1.3, (t.sc || 1) * .8) : 1.5;
// hedefte hangi bölgeye vurulduğu: önce yeteneğin bölgesi, yoksa en yaralı açık bölge
function aimRegion(t, spec, pref) { const rs = regionsOf(t); if (!rs.length) return null; if (pref && rs.includes(pref)) return pref; return pickRegion(t, spec && spec.region || 'most', {}) || rs[0]; }
const aimXY = (t, r) => r ? regionXY(t, r) : [unitX(t), unitY(t) - unitH(t) * .5];

// ---- koreografiler: pre (hazırlık ve yaklaşma), hit (her vuruşta), post (dönüş) ----
const SKANIM = {
  // varsayılan: atıl, çapraz kes
  strike: {
    async pre(u, ts) { await dashTo(u, frontOx(u, ts[0]), 0, 220); setAnim(u, 'slash', .34, false); await wait(140); },
    hit(u, t, r) { const [x, y] = aimXY(t, aimRegion(t)); cutAt(x, y, -.8, 90, '#c8d2ff', 3); fxXY('n_slash', x, y, tSize(t), .4, 1); sfx('sword-1', .5); },
    async post(u) { await wait(200); await goHome(u); },
  },
  // Neşter Darbesi: bölgeyi kilitle, ince ve hızlı bir saplama
  pierce: {
    async pre(u, ts, spec) { const t = ts[0], [x, y] = aimXY(t, aimRegion(t, spec)); markAt(x, y, '#3ff0c8', 14); sfx('dagger-swish', .45); await wait(220); await dashTo(u, frontOx(u, t, 110), 0, 170); setAnim(u, 'thrust', .3, false); await wait(120); },
    hit(u, t) { const [x, y] = aimXY(t, aimRegion(t)); cutAt(x, y, 0, 120, '#3ff0c8', 2); fxXY('n_blood', x, y, 1.2, .4, 0); sfx('knife', .6); },
    async post(u) { await wait(160); await goHome(u); },
  },
  // Bölge Okuması: dört bölgeyi sırayla işaretle, sonra iki hızlı çapraz kesik
  scan: {
    async pre(u, ts) { const t = ts[0]; setAnim(u, 'spell', .5, false); for (const r of regionsOf(t)) { const [x, y] = regionXY(t, r); markAt(x, y, '#b07aff', 12); sfx('magic-faeriefire', .2); await wait(90); } await dashTo(u, frontOx(u, t), 0, 180); setAnim(u, 'slash', .3, false); await wait(110); },
    hit(u, t) { const [x, y] = aimXY(t, null); cutAt(x - 8, y, -.7, 80, '#b07aff', 2.5); cutAt(x + 8, y, .7, 80, '#b07aff', 2.5); sfx('dagger-swish', .5); },
    async post(u) { await wait(180); await goHome(u); },
  },
  // Kemik Haritası: yüksek sıçrayış, yere çakılan ağır darbe, kemik kıymıkları
  bone: {
    async pre(u, ts) { await leapTo(u, frontOx(u, ts[0], 80), 90, 360); setAnim(u, 'slash', .3, false); await wait(90); },
    hit(u, t, r) { const x = unitX(t), y = unitY(t); fxXY('n_boom', x, y - unitH(t) * .45, tSize(t) * 1.1, .5, 1); shockAt(x, y, 140, '#e8e0c8'); burst(x, y - unitH(t) * .5, '#e8e0c8', 18, 240, .6, 3); shake(9); sfx('skeleton-hit-1', .7); sfx('club', .5); },
    async post(u) { await wait(260); await goHome(u); },
  },
  // Topal Bırak: alçak süpürme, bacağa yatay kesik, toz
  hamstring: {
    async pre(u, ts) { await dashTo(u, frontOx(u, ts[0], 85), 8, 200); setAnim(u, 'slash', .3, false); await wait(120); },
    hit(u, t) { const [x, y] = aimXY(t, aimRegion(t, null, 'leg')); cutAt(x, y, .08, 130, '#ffb14a', 3); fxXY('n_puff', x, unitY(t) - 6, 1.4, .5, 0); sfx('dagger-swish', .6); },
    async post(u) { await wait(180); await goHome(u); },
  },
  // Silahsızlandır: kola saplama, metal kıvılcımı
  disarm: {
    async pre(u, ts) { await dashTo(u, frontOx(u, ts[0], 115), 0, 200); setAnim(u, 'thrust', .32, false); await wait(130); },
    hit(u, t) { const [x, y] = aimXY(t, aimRegion(t, null, 'arm')); fxXY('n_spark', x, y, 1.5, .45, 1); burst(x, y, '#ffe24a', 16, 260, .4, 2); cutAt(x, y, -.3, 70, '#ffe24a', 2.5); shake(5); sfx('sword-1', .6); sfx('mace', .4); },
    async post(u) { await wait(180); await goHome(u); },
  },
  // Yarayı Deş: hedefin içinden geçer, her yaralı bölgede kan
  lance: {
    async pre(u, ts) { const t = ts[0]; for (const r of regionsOf(t)) if (cnt(t, 'wound', r) && !isBroken(t, r)) { const [x, y] = regionXY(t, r); markAt(x, y, '#ff4a8a', 11); } await wait(200); await dashTo(u, frontOx(u, t, 60), 0, 180); setAnim(u, 'slash', .26, false); },
    hit(u, t) { for (const r of regionsOf(t)) { const [x, y] = regionXY(t, r); cutAt(x, y, -.5 + Math.random(), 60, '#ff4a8a', 2.5); fxXY('n_blood', x, y, 1.1, .4, 0); } sfx('knife', .6); sfx('squishy-hit', .4); },
    async post(u, ts) { await dashTo(u, frontOx(u, ts[0], -70), 0, 160); await wait(120); await goHome(u); },
  },
  // Dört Köşe Hükmü: güç topla, havaya yüksel, dört köşeye çakıl
  execute: {
    async pre(u, ts) { const t = ts[0]; G.bt.fx.push({ k: 'aura', u, col: '#ff4a8a', t: 0, dur: .7 / (G.speed || 1) }); sfx('magic-dark', .5); for (const r of regionsOf(t)) { const [x, y] = regionXY(t, r); markAt(x, y, '#ff4a8a', 16); } await wait(480); await leapTo(u, frontOx(u, t, 70), 150, 420); setAnim(u, 'slash', .3, false); await wait(80); },
    hit(u, t) { const x = unitX(t), y = unitY(t), h = unitH(t); G.flash = Math.max(G.flash || 0, .35); fxXY('n_crit', x, y - h * .5, tSize(t) * 1.3, .55, 1); shockAt(x, y, 190, '#ff4a8a'); for (const r of regionsOf(t)) { const [rx, ry] = regionXY(t, r); cutAt(rx, ry, Math.random() * 3, 70, '#ff4a8a', 3); } shake(13); sfx('explosion', .6); },
    async post(u) { await wait(320); await goHome(u); },
  },
  // Anatomi Dersi: düşmanların ortasına atıl, iki dönüşlü kesik bütün sırayı süpürür
  sweep: {
    async pre(u, ts) { await dashTo(u, midOx(u, ts), 0, 240); setAnim(u, 'slash', .26, false); await wait(110); fxp({ k: 'seq', fam: 'n_wind', x: unitX(u) + 110, y: unitY(u) - 50, s: 2.2, add: 1, dur: .5 }); shockAt(unitX(u) + 110, unitY(u), 260, '#c8d2ff'); sfx('tail', .5); setAnim(u, 'slash', .26, false); },
    hit(u, t) { const [x, y] = aimXY(t, null); cutAt(x, y, -.25, 110, '#c8d2ff', 2.5); sfx('dagger-swish', .35); },
    async post(u) { await wait(220); await goHome(u); },
  },
};
// uzaktan: yerinde büyü pozu, hedefte yeteneğin efekti (fx) patlar; hasarsız yeteneklerde de poz oynar
SKANIM.cast = {
  async pre(u, ts, spec) { setAnim(u, 'spell', .55, false); fxAt(u, 'mage', 1.1, unitH(u) * .9); sfx('magic-faeriefire', .4); await wait(330); for (const t of ts.slice(0, 3)) fxXY(spec.fx || 'n_dark', unitX(t), unitY(t) - unitH(t) * .5, tSize(t), .5, 1); },
  hit(u, t, r, spec) { const [x, y] = aimXY(t, null); fxXY(spec && spec.fx || 'n_dark', x, y, tSize(t) * .8, .4, 1); sfx('magic-dark', .35); },
  async post(u) { await wait(220); u.anim = null; },
};
// dosta yönelik: kutsama pozu ve hedefte ışık
SKANIM.bless = {
  async pre(u, ts) { setAnim(u, 'spell', .55, false); fxAt(u, 'mage', 1, unitH(u) * .9); sfx('magic-holy-1', .35); await wait(300); for (const t of ts.slice(0, 4)) fxXY('n_holy', unitX(t), unitY(t) - unitH(t) * .5, 1.3, .55, 1); },
  async post(u) { await wait(200); u.anim = null; },
};
// ok atışı: yay pozu, hedefe uçan ok, isabette darbe
SKANIM.shot = {
  async pre(u, ts) { setAnim(u, 'shoot', .55, false); await wait(360); sfx('bow', .6); for (const t of ts.slice(0, 5)) projFx(u, t, 'arrow', .25); await wait(220); },
  hit(u, t) { const [x, y] = aimXY(t, null); fxXY('n_hit', x, y, 1.2, .35, 1); sfx('bow-miss', .25); },
  async post(u) { await wait(160); u.anim = null; },
};
// sınıf tarzına göre varsayılan koreografi
const STYLE_ANIM = { melee: 'strike', thrust: 'pierce', cast: 'cast', shoot: 'shot' };
// Savaşçı düğümleri → koreografi
const SKANIM_ID = { w_nester: 'pierce', w_okuma: 'scan', w_kemik: 'bone', w_topal: 'hamstring', w_silah: 'disarm', w_des: 'lance', w_dortkose: 'execute', w_ders: 'sweep' };

// tarifli yeteneği koreografiyle oynatır; düşmanlar ve test modu doğrudan çalıştırır
async function playSkill(u, spec, ts, run) {
  const C = u.side === 'p' && ts.length && ts[0] !== u ? (ts[0].side === u.side ? SKANIM.bless : SKANIM[spec.anim || SKANIM_ID[spec.id] || STYLE_ANIM[u.style] || 'strike']) : null;
  if (!C) return run();
  u._chor = C;
  try { await C.pre(u, ts, spec); await run(); if (G.bt) await C.post(u, ts, spec); }
  finally { u._chor = null; u.ox = 0; u.oy = 0; u.anim = null; }
}

/* ---- Kombo: yeteneğin şu anki hedefe kurulmuş düzeni bozup bozmayacağını önceden söyler ----
   Bir bölgeyi kıracaksa, koşullu etkisi tutuyorsa ya da infaz/deşme hazırsa kombodur. Kombolu her yetenek
   zinciri bir artırır (her halka +%10 hasar, en fazla +%30); kombosuz yetenek ya da düz saldırı zinciri sıfırlar. */
const CHAIN_STEP = .1, CHAIN_MAX = 3;
function comboOf(u, s, t) {
  if (!s || !s.do || !t || !t.alive) return null;
  const rs = regionsOf(t), open = rs.filter(r => !isBroken(t, r));
  for (const e of s.do) {
    if (e.t === 'custom' && e.fn === 'dortKose' && rs.length && brokenN(t) >= dortNeed(t, e)) return 'İnfaz hazır';
    if (e.t === 'custom' && e.fn === 'yarayiDes') { const n = open.reduce((a, r) => a + cnt(t, 'wound', r), 0); if (n >= 3) return n + ' yara deşilir'; }
    if (e.t === 'cnt' && e.key === 'wound' && e.region && e.n > 0 && e.to !== 'allFoes') {
      const r = pickRegion(t, e.region, {}); if (r && !isBroken(t, r) && cnt(t, 'wound', r) + e.n >= 3) return (REGN[r] || r) + ' kırılır';
    }
    if (e.if && testAll(e.if, u, t, {}) && !(e.if.length === 1 && e.if[0].not)) return 'Koşul tuttu';
  }
  return null;
}
{ const _ps = playSkill; playSkill = async function (u, spec, ts, run) {
  if (u.side !== 'p') return _ps.apply(this, arguments);
  const c = comboOf(u, spec, ts[0]);
  if (c) { u.chain = Math.min(CHAIN_MAX, (u.chain || 0) + 1); u._cmb = u.chain * CHAIN_STEP; popup(u, 'KOMBO ×' + u.chain + ' · ' + c, '#ffb14a', 18); }
  else u.chain = 0;
  try { return await _ps.apply(this, arguments); } finally { u._cmb = 0; }
}; }
