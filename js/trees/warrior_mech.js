/* ================= SAVAŞÇI AĞAÇLARININ MOTOR PARÇALARI =================
   Yara Haritacısı dışındaki dokuz ağacın kuralları: yeni etki türleri (MECH_EFF), açıklamaları (MECH_ETXT),
   kalıcı pasif bayrakları (flag), hasar kancaları ve tur kancaları. Tarifler js/trees/warrior.js içinde.
   Sayaçlar u.cnt kutusunda: echo (bekleyen yankı), doom (hüküm turu), debt (borç), oath (tutulan yemin),
   soul (ruh), shard:fire|ice|bone (parça), curse (lanet), read (okunmuş niyet). */
const MECH_EFF = {}, MECH_ETXT = {};
const fl = (u, k) => (u && u.fl && u.fl[k]) || 0;
const foesOf = u => (u.side === 'p' ? G.bt.foes : G.bt.heroes).filter(f => f.alive);
const pctT = v => '%' + Math.round(v * 100);

// pasif bayrak: savaş başında birime kalıcı bir değer ekler; açıklaması bayrağın kendisinden
const FLAGTXT = {
  echoMul: v => 'yankıların ' + pctT(v) + ' daha güçlü', echoChain: () => 'her yankı bir kez daha, yarı güçle yankılanır', echoStack: v => 'aynı anda patlayan her yankı bir sonrakini ' + pctT(v) + ' güçlendirir',
  echoGuard: v => 'bekleyen yankın varken aldığın hasar ' + pctT(v) + ' azalır',
  doomPow: v => 'hükümlerin ' + pctT(v) + ' daha ağır patlar', doomSpread: v => 'patlayan hüküm ' + pctT(v) + ' gücüyle yandaki düşmana sıçrar',
  debtShare: v => 'aldığın hasarın ' + pctPos(v) + ' borca yazılır', debtPow: v => 'borcun canının her %10\'u için ' + pctT(v) + ' hasar', debtKill: v => 'her öldürme canının ' + pctPos(v) + ' kadar borç öder',
  debtTurns: v => 'borç ' + v + ' tur daha geç gelir',
  oathPow: v => 'tuttuğun her yemin ' + pctT(v) + ' hasar verir (savaş boyunca)', oathSoft: v => 'bozulan yeminin bedeli ' + pctT(v) + ' hafifler',
  soulKill: v => 'ölen her düşman ' + v + ' ruh bırakır', ghostPow: v => 'hayaletler ' + pctT(v) + ' daha güçlü vurur', ghostTurns: v => 'hayaletler ' + v + ' tur daha kalır',
  slamPow: v => 'çarpışmalar ' + pctT(v) + ' daha ağır', backPow: v => 'arka sıradaki düşmanlara ' + pctT(v) + ' fazla hasar',
  shardHit: v => 'her vuruş ' + pctT(v) + ' şansla bir parça koparır', forgeTurns: v => 'dövülen silah ' + v + ' tur daha dayanır', forgePow: v => 'dövülen silahın etkileri ' + pctT(v) + ' güçlü',
  cursePow: v => 'her lanet ' + pctT(v) + ' ek hasar verir', curseDrain: v => 'lanetlerin canını ' + pctT(v) + ' daha az yakar', curseCap: v => 'en fazla ' + v + ' lanet daha taşırsın',
  readCrit: v => 'niyetini okuduğun düşmana kritik şansın ' + pctT(v) + ' artar', ripostePow: v => 'karşılıkların ' + pctT(v) + ' güçlü',
};
MECH_FN.flag = async ({ u, e }) => { u.fl = u.fl || {}; u.fl[e.k] = (u.fl[e.k] || 0) + e.v; };
MECH_TXT.flag = e => FLAGTXT[e.k] ? FLAGTXT[e.k](e.v) : '';
const FLAG = (k, v) => ({ t: 'custom', fn: 'flag', k, v });

// ortak: büyü/mekanik vuruşu (yürümeden, hedefte efektle)
async function mechHit(u, t, pow, el, col, label) {
  if (!t || !t.alive) return 0;
  const r = calcHit(u, t, { pow, tgt: 'one' }, el || 'phys'); if (r.miss) { popup(t, 'Iskaladı', '#ddd', 15); return 0; }
  const d = Math.max(1, r.d || 0); await dealRaw(t, d, col || '#ff4a8a', label); return d;
}
// sayacın kendine (self) mi hedefe mi yazıldığı
const cntSelf = (u, k) => cnt(u, k);

/* ===================== YANKI ÇELİĞİ ===================== */
// bekleyen yankı: bt.delayed içinde echo:k taşıyan kayıt; sahibinin turu başında patlar
const echoBody = L => (L || []).filter(e => !['echo', 'rage', 'oath', 'ghost', 'flag', 'echoNow', 'echoBurst', 'echoMove'].includes(e.t) && !(e.t === 'custom' && e.fn === 'flag'));
const scaled = (L, k) => JSON.parse(JSON.stringify(L)).map(e => { if (e.pow != null && (e.t === 'dmg' || e.t === 'custom')) e.pow = +(e.pow * k).toFixed(2); return e; });
const pendingEchoes = u => (G.bt && G.bt.delayed || []).filter(d => d.u === u && d.echo);
function echoSync(u) { cntSet(u, 'echo', pendingEchoes(u).length); }
MECH_EFF.echo = async ({ u, ts, e, skill }) => {
  const k = (e.k || .5) * (1 + fl(u, 'echoMul')), body = echoBody(skill && skill.do);
  if (!body.length) return; const bt = G.bt; bt.delayed = bt.delayed || [];
  bt.delayed.push({ at: bt.round + (e.turns || 1), u, ts: ts.slice(), do: scaled(body, k), skill: Object.assign({}, skill, { n: (skill && skill.n || '') + ' (yankı)' }), echo: k, chain: e.chain || fl(u, 'echoChain') });
  echoSync(u); popup(u, 'Yankı bırakıldı', '#9cf0ff', 14);
};
MECH_ETXT.echo = e => (e.turns > 1 ? e.turns + ' tur sonra' : 'sonraki turunda') + ' ' + pctT(e.k || .5) + ' güçle kendini tekrarlar' + (e.chain ? ' (yankısı da yankılanır)' : '');
// yankıyı çalıştır: yürümeden, hayalet kesiklerle
const ECHO_CHOR = { hit(u, t) { const [x, y] = aimXY(t, null); cutAt(x, y, -.6 + Math.random() * .4, 90, '#9cf0ff', 2.5); fxXY('n_wind', x, y, 1.1, .4, 1); sfx('dagger-swish', .35); } };
async function fireEcho(d, i) {
  const u = d.u; if (!u.alive) return;
  let ts = d.ts.filter(t => t && t.alive); if (!ts.length) { const f = foesOf(u); if (!f.length) return; ts = [f[0]]; }
  const mul = 1 + i * fl(u, 'echoStack'), L = mul !== 1 ? scaled(d.do, mul) : d.do;
  popup(u, 'YANKI · ' + (d.skill.n || ''), '#9cf0ff', 16); ghost(u);
  const was = u._chor; u._chor = ECHO_CHOR;
  try { await runList(u, L, ts, { labeled: 1, echo: 1 }, d.skill); } finally { u._chor = was; }
  await emit('echo', { src: u, tgt: ts[0] });
  if (d.chain && G.bt) { G.bt.delayed.push(Object.assign({}, d, { at: G.bt.round + 1, do: scaled(d.do, .5), chain: d.chain - 1, echo: d.echo * .5 })); }
}
// gecikmiş etkiler + yankılar, sahibinin turu başında
runDelayed = async function (u) {
  const bt = G.bt; if (!bt || !bt.delayed) return;
  const due = bt.delayed.filter(d => d.u === u && d.at <= bt.round);
  bt.delayed = bt.delayed.filter(d => !due.includes(d));
  let i = 0;
  for (const d of due) { if (!G.bt) return; if (d.echo) await fireEcho(d, i++); else await runList(u, d.do, d.ts, {}, d.skill); }
  echoSync(u);
};
MECH_EFF.echoNow = async ({ u }) => { const L = pendingEchoes(u); G.bt.delayed = G.bt.delayed.filter(d => !L.includes(d)); let i = 0; for (const d of L) await fireEcho(d, i++); echoSync(u); };
MECH_ETXT.echoNow = () => 'bekleyen bütün yankıların hemen patlar';
MECH_EFF.echoMove = async ({ u, ts }) => { for (const d of pendingEchoes(u)) d.ts = ts.slice(); if (ts[0]) popup(ts[0], 'Yankılar burada', '#9cf0ff', 14); };
MECH_ETXT.echoMove = () => 'bekleyen yankıların bu hedefe yönelir';
MECH_EFF.echoBurst = async ({ u, ts, e }) => {
  const L = pendingEchoes(u); if (!L.length) { popup(u, 'Yankı yok', '#8e98c4', 14); return; }
  G.bt.delayed = G.bt.delayed.filter(d => !L.includes(d)); echoSync(u);
  const pow = L.reduce((s, d) => s + d.do.filter(x => x.t === 'dmg').reduce((a, x) => a + x.pow * (x.hits || 1), 0), 0) * (e.k || 1.5);
  for (const t of ts) await mechHit(u, t, pow, 'phys', '#9cf0ff', 'Sessizlik');
};
MECH_ETXT.echoBurst = e => 'bekleyen bütün yankılarını yutar, toplam güçlerinin ×' + (e.k || 1.5) + ' katı kadar tek seferde vurur';
TRIG_OWNER.echo = 'src'; TRIGN.echo = 'Bir yankın patladığında';
CNTN.echo = 'yankı';

/* ===================== KIYAMET SAATİ ===================== */
// hüküm: hedefte geri sayan saat (cnt doom = kalan tur), u.doomP = biriken güç, u.doomBy = sahibi
MECH_EFF.doom = async ({ u, ts, e }) => {
  for (const t of ts) {
    if (!t.alive) continue; const had = cnt(t, 'doom');
    t.doomP = (t.doomP || 0) + (e.pow || 1.5); t.doomBy = u;
    cntSet(t, 'doom', had ? Math.min(had, e.n || 3) : (e.n || 3));
    markAt(...regionXY(t, 'torso'), '#b07aff', 18); popup(t, '⌛ Hüküm ' + cnt(t, 'doom'), '#b07aff', 16);
  }
};
MECH_ETXT.doom = e => (e.n || 3) + ' tur sonra ×' + (e.pow || 1.5) + ' güçle patlayan hüküm koyar (aynı hedefe konan hükümler güçlerini toplar)';
MECH_EFF.doomShift = async ({ ts, e }) => { for (const t of ts) if (cnt(t, 'doom')) { cntSet(t, 'doom', Math.max(1, cnt(t, 'doom') + e.n)); popup(t, '⌛ ' + cnt(t, 'doom'), '#b07aff', 15); } };
MECH_ETXT.doomShift = e => 'hükmün saatini ' + Math.abs(e.n) + ' tur ' + (e.n < 0 ? 'hızlandırır' : 'geri sarar');
MECH_EFF.doomGrow = async ({ ts, e }) => { for (const t of ts) if (cnt(t, 'doom')) { t.doomP = +(t.doomP * (1 + e.v)).toFixed(2); popup(t, '⌛ güçlendi', '#b07aff', 13); } };
MECH_ETXT.doomGrow = e => (e.to === 'allFoes' ? 'bütün hükümlerin' : 'hükmün') + ' gücünü ' + pctT(e.v) + ' artırır';
async function doomBlow(t, mul) {
  const by = t.doomBy, pow = (t.doomP || 1) * (mul || 1) * (1 + fl(by, 'doomPow'));
  cntSet(t, 'doom', 0); t.doomP = 0;
  fxXY('n_dark', unitX(t), unitY(t) - unitH(t) * .5, tSize(t) * 1.3, .6, 1); shockAt(unitX(t), unitY(t), 150, '#b07aff'); shake(8); sfx('magic-dark-big', .6);
  const d = by ? await mechHit(by, t, pow, 'dark', '#b07aff', 'Hüküm') : 0;
  if (by && fl(by, 'doomSpread')) { const n = foesOf(by).find(f => f !== t); if (n) await mechHit(by, n, pow * fl(by, 'doomSpread'), 'dark', '#b07aff', 'Hüküm sıçradı'); }
  await emit('doom', { src: by, tgt: t, dmg: d });
}
MECH_EFF.doomNow = async ({ ts, e }) => { for (const t of ts) if (t.alive && cnt(t, 'doom')) await doomBlow(t, e.k || 1); };
MECH_ETXT.doomNow = e => 'hükmü beklemeden patlatır' + (e.k && e.k !== 1 ? ' (gücünün ×' + e.k + ' katı)' : '');
MECH_EFF.doomPass = async ({ u, ts }) => {
  for (const t of ts) { if (!cnt(t, 'doom')) continue; const n = foesOf(u).filter(f => f !== t).sort((a, b) => b.hp - a.hp)[0]; if (!n) continue;
    cntSet(n, 'doom', cnt(t, 'doom')); n.doomP = (n.doomP || 0) + t.doomP; n.doomBy = t.doomBy; cntSet(t, 'doom', 0); t.doomP = 0; popup(n, '⌛ Hüküm devredildi', '#b07aff', 15); }
};
MECH_ETXT.doomPass = () => 'hükmü canı en yüksek diğer düşmana devreder (gücü üstündekine eklenir)';
TRIG_OWNER.doom = 'src'; TRIGN.doom = 'Bir hükmün patladığında'; CNTN.doom = 'hüküm';

/* ===================== KAN BORCU ===================== */
// borç kendinde (cnt debt, can puanı cinsinden). Vade (cnt debtT) her turunda bir azalır; sıfırda borç bir anda ödenir (seni 1 canın altına indirmez)
const DEBT_DUE = 3;
function debtAdd(u, n) { if (n <= 0) return; if (!cnt(u, 'debt')) cntSet(u, 'debt', 0); cntAdd(u, 'debt', Math.round(n)); if (!cnt(u, 'debtT')) cntSet(u, 'debtT', DEBT_DUE + fl(u, 'debtTurns')); }
async function debtPay(u, n, why) { const d = cnt(u, 'debt'); if (!d) return; const p = Math.min(d, Math.round(n)); cntSet(u, 'debt', d - p); popup(u, '−' + p + ' borç' + (why ? ' · ' + why : ''), '#7be07b', 15); if (!cnt(u, 'debt')) cntSet(u, 'debtT', 0); }
MECH_EFF.debt = async ({ u, e }) => { debtAdd(u, u.maxHp * e.v); popup(u, '+' + Math.round(u.maxHp * e.v) + ' borç', '#ff4a8a', 15); };
MECH_ETXT.debt = e => 'canının ' + pctPos(e.v) + ' kadar borçlanırsın';
MECH_EFF.pay = async ({ u, e }) => debtPay(u, u.maxHp * e.v);
MECH_ETXT.pay = e => 'canının ' + pctPos(e.v) + ' kadar borç öder';
MECH_EFF.debtHeal = async ({ u, e }) => { const d = cnt(u, 'debt'), h = Math.round(d * (e.v || .5)); if (!h) return; await debtPay(u, h); await healUnit(u, h * (e.k || 1)); };
MECH_ETXT.debtHeal = e => 'borcunun ' + pctPos(e.v || .5) + 'ni öder ve ' + (e.k && e.k !== 1 ? 'ödediğinin ×' + e.k + ' katı' : 'ödediğin') + ' kadar iyileşirsin';
// borçla vur: borcun ×k katı kadar hasar, borç silinir (keep: bu oran kalır)
MECH_EFF.debtHit = async ({ u, ts, e }) => {
  const d = cnt(u, 'debt'); if (!d) { popup(u, 'Borç yok', '#8e98c4', 14); return; }
  for (const t of ts) if (t.alive) await dealRaw(t, Math.max(1, Math.round(d * (e.k || .7))), '#ff4a8a', 'Kan Borcu');
  cntSet(u, 'debt', Math.round(d * (e.keep || 0))); if (!cnt(u, 'debt')) cntSet(u, 'debtT', 0);
};
MECH_ETXT.debtHit = e => 'borcunun ×' + (e.k || .7) + ' katı kadar hasar verir, borcun ' + (e.keep ? pctPos(e.keep) + ' kalır' : 'silinir');
async function debtDue(u) {
  const d = cnt(u, 'debt'); if (!d) return; cntAdd(u, 'debtT', -1); if (cnt(u, 'debtT') > 0) return;
  cntSet(u, 'debt', 0); const hit = Math.min(d, Math.max(0, u.hp - 1)); popup(u, 'BORÇ GELDİ', '#ff4a8a', 20); shake(6);
  if (hit) await dealRaw(u, hit, '#ff4a8a', 'Kan Borcu', true);
}
CNTN.debt = 'borç';

/* ===================== YEMİN TAŞIYICISI ===================== */
// yemin: u.oath = { k, n (kalan tur), sworn (hedef), ok[], bad[], broken }; sonunda tutulduysa ok, bozulduysa bad çalışır
const OATHN = { noguard: 'Savunmayacağım', focus: 'Önce bunu düşüreceğim', skills: 'Düz vurmayacağım', kill: 'Kan dökeceğim', bleedless: 'Yara almayacağım' };
const OATHD = { noguard: 'savunmaya geçmezsen', focus: 'yeminli hedeften başkasına vurmazsan', skills: 'düz saldırı yapmazsan', kill: 'süre içinde bir düşman öldürürsen', bleedless: 'canının %20\'sinden fazlasını kaybetmezsen' };
MECH_EFF.oath = async ({ u, ts, e }) => {
  if (u.oath) { popup(u, 'Önceki yemin bozuldu', '#ff4a8a', 14); await oathEnd(u, false); }
  u.oath = { k: e.k, n: e.turns || 2, sworn: ts[0], ok: e.ok || [], bad: e.bad || [], hp0: u.hp, killed: 0 };
  popup(u, 'YEMİN: ' + OATHN[e.k], '#ffd98a', 17); fxAt(u, 'holy', 1.1);
};
MECH_ETXT.oath = e => 'Yemin "' + OATHN[e.k] + '" (' + (e.turns || 2) + ' tur): ' + OATHD[e.k] + ' ' + e.ok.map(effectText).join(', ') + (e.bad && e.bad.length ? '; bozarsan ' + e.bad.map(effectText).join(', ') : '');
async function oathEnd(u, kept) {
  const o = u.oath; if (!o) return; u.oath = null;
  if (kept) { cntAdd(u, 'oath', 1); popup(u, 'YEMİN TUTULDU', '#ffd98a', 19); fxAt(u, 'holy', 1.3); sfx('magic-holy-1', .5); await runList(u, o.ok, [o.sworn].filter(t => t && t.alive), {}, null); await emit('oath', { src: u }); }
  else { popup(u, 'YEMİN BOZULDU', '#ff4a8a', 19); sfx('magic-dark', .4); const soft = 1 - fl(u, 'oathSoft'); await runList(u, soft < 1 ? scaled(o.bad, soft) : o.bad, [u], {}, null); }
}
function oathCheck(u, act) {
  const o = u.oath; if (!o || o.broken) return;
  if (o.k === 'noguard' && act.kind === 'guard') o.broken = 1;
  if (o.k === 'skills' && act.kind === 'attack') o.broken = 1;
  if (o.k === 'focus' && o.sworn && o.sworn.alive && act.target && act.target !== o.sworn && (act.kind === 'attack' || act.kind === 'skill')) o.broken = 1;
  if (o.broken) popup(u, 'Yemin bozuluyor!', '#ff4a8a', 15);
}
async function oathTick(u) {
  const o = u.oath; if (!o) return;
  if (o.k === 'bleedless' && o.hp0 - u.hp > u.maxHp * .2) o.broken = 1;
  if (o.broken) return oathEnd(u, false);
  if (--o.n > 0) return;
  await oathEnd(u, o.k === 'kill' ? o.killed > 0 : true);
}
// yeminle vur: ×pow, tuttuğun her yemin için +×per
MECH_EFF.oathHit = async ({ u, ts, e }) => { const pow = (e.pow || 1) + (e.per || .4) * cnt(u, 'oath'); for (const t of ts) await mechHit(u, t, pow, 'holy', '#ffd98a', 'Yemin Hükmü'); fxAt(ts[0] || u, 'holy', 1.3); };
MECH_ETXT.oathHit = e => '×' + (e.pow || 1) + ' kutsal hasar, bu savaşta tuttuğun her yemin için +×' + (e.per || .4);
TRIG_OWNER.oath = 'src'; TRIGN.oath = 'Bir yemini tuttuğunda'; CNTN.oath = 'tutulan yemin';

/* ===================== DÜŞMÜŞLERİN SANCAĞI ===================== */
// ruh kendinde (cnt soul). Hayalet: u.ghosts = [{ n (kalan tur), k }]; her turunun sonunda son kullandığın yeteneği k güçle tekrarlar
MECH_EFF.soul = async ({ u, e }) => { cntAdd(u, 'soul', e.n); popup(u, (e.n > 0 ? '+' : '') + e.n + ' ruh', '#a8f0ff', 14); };
MECH_ETXT.soul = e => (e.n > 0 ? '+' : '') + e.n + ' ruh';
MECH_EFF.ghost = async ({ u, e }) => {
  const cost = e.cost ?? 1, have = cnt(u, 'soul'), n = Math.min(e.max || 9, cost ? Math.floor(have / cost) : Infinity);
  if (!n) { popup(u, 'Yeterli ruh yok · düşman öldür', '#8e98c4', 14); return; }
  cntAdd(u, 'soul', -n * cost); u.ghosts = u.ghosts || [];
  for (let i = 0; i < n; i++) u.ghosts.push({ n: (e.turns || 2) + fl(u, 'ghostTurns'), k: (e.k || .3) * (1 + fl(u, 'ghostPow')) });
  popup(u, n + ' hayalet savaşçı', '#a8f0ff', 18); fxAt(u, 'dark', 1.3); sfx('wail', .4);
};
MECH_ETXT.ghost = e => (e.cost === 0 ? 'bedavaya ' + (e.max || 1) + ' hayalet savaşçı çağırır' : (e.cost || 1) + ' ruh başına bir hayalet savaşçı çağırır (en fazla ' + (e.max || 9) + ')') + ': ' + (e.turns || 2) + ' tur boyunca her turunun sonunda son yeteneğini ' + pctT(e.k || .3) + ' güçle tekrarlar';
const GHOST_CHOR = { hit(u, t) { const [x, y] = aimXY(t, null); cutAt(x, y, .5, 80, '#a8f0ff', 2); fxXY('n_dark', x, y, 1, .35, 1); } };
async function ghostsAct(u) {
  if (!u.ghosts || !u.ghosts.length || !u.alive) return;
  const s = u.lastSkill; const foes = foesOf(u);
  const body0 = s && foes.length ? echoBody(s.do) : [];
  // tekrarlanacak hasar yeteneği yoksa her hayalet en öndeki düşmana kendisi vurur
  if (!body0.length && foes.length) { popup(u, 'Hayaletler saldırıyor', '#a8f0ff', 15); for (const g of u.ghosts) { const t = foesOf(u)[0]; if (!t) break; GHOST_CHOR.hit(u, t); await mechHit(u, t, .45 + g.k, 'dark', '#a8f0ff', 'Hayalet'); } }
  if (s && foes.length) {
    const body = body0, k = u.ghosts.reduce((a, g) => a + g.k, 0);
    if (body.length) { popup(u, 'Hayaletler: ' + s.n, '#a8f0ff', 15); const was = u._chor; u._chor = GHOST_CHOR;
      try { await runList(u, scaled(body, k), s.tgt === 'all' ? foes : [foes[0]], { labeled: 1, ghost: 1 }, s); } finally { u._chor = was; } }
  }
  u.ghosts.forEach(g => g.n--); u.ghosts = u.ghosts.filter(g => g.n > 0);
}
// ruhla vur: bütün ruhları harcar, ruh başına ×k karanlık hasar (keep: bu oranı saklar)
MECH_EFF.soulHit = async ({ u, ts, e }) => {
  const n = cnt(u, 'soul'); if (!n) { popup(u, 'Ruh yok · düşman öldür', '#8e98c4', 14); return; }
  for (const t of ts) if (t.alive) { fxXY('n_dark', unitX(t), unitY(t) - unitH(t) * .5, 1.5, .5, 1); await mechHit(u, t, n * (e.k || .45), 'dark', '#a8f0ff', 'Ruh Patlaması'); }
  cntSet(u, 'soul', Math.floor(n * (e.keep || 0)));
};
MECH_ETXT.soulHit = e => 'bütün ruhlarını harcar: ruh başına ×' + (e.k || .45) + ' karanlık hasar' + (e.keep ? ' (ruhlarının ' + pctPos(e.keep) + ' kalır)' : '');
CNTN.soul = 'ruh';

/* ===================== YERÇEKİMİ ÇEKİCİ ===================== */
// iki sıra: ön (yakın) ve arka. Çarptırma: hedef öbür sıradaki en yakın düşmanla yer değiştirir, ikisi de çarpışma hasarı alır
async function moveTo(t, x) { await tween(t, 'x', x, 260); }
MECH_EFF.slam = async ({ u, ts, e }) => {
  for (const t of ts) {
    if (!t.alive) continue; const other = foesOf(u).filter(f => f !== t && f.row !== t.row).sort((a, b) => Math.abs(a.y - t.y) - Math.abs(b.y - t.y))[0];
    const pow = (e.pow || .6) * (1 + fl(u, 'slamPow'));
    if (other) {
      const tx = t.x, ox = other.x, tr = t.row; await Promise.all([moveTo(t, ox), moveTo(other, tx)]); t.row = other.row; other.row = tr;
      shockAt((tx + ox) / 2, t.y, 120, '#c8d2ff'); shake(7); sfx('cave-in', .4);
      await mechHit(u, t, pow, 'earth', '#c8d2ff', 'Çarpışma'); await mechHit(u, other, pow, 'earth', '#c8d2ff', 'Çarpışma');
      await emit('collide', { src: u, tgt: t });
    } else { const back = (t.row || 'front') === 'front'; await moveTo(t, t.x + (back ? 140 : -140)); t.row = back ? 'back' : 'front'; popup(t, back ? 'Arkaya savruldu' : 'Öne çekildi', '#c8d2ff', 15); }
  }
};
MECH_ETXT.slam = e => 'hedefi öbür sıradaki düşmanla çarpıştırır: ikisi de ×' + (e.pow || .6) + ' çarpışma hasarı alır (öbür sıra boşsa hedef oraya savrulur)';
MECH_EFF.crush = async ({ u, ts, e }) => {
  for (const t of ts.slice(0, 1)) {
    if (!t.alive) continue; const row = foesOf(u).filter(f => (f.row || 'front') === (t.row || 'front')), pow = (e.pow || .4) * row.length * (1 + fl(u, 'slamPow'));
    fxXY('n_earth', unitX(t), unitY(t) - 30, 2, .5, 1); shake(8); sfx('cave-in', .5);
    for (const f of row) await mechHit(u, f, pow, 'earth', '#c8d2ff', 'Ezilme');
  }
};
MECH_ETXT.crush = e => 'hedefin sırasındaki her düşmana, o sıradaki düşman sayısı × ' + (e.pow || .4) + ' hasar';
MECH_EFF.pull = async ({ u, ts }) => { for (const t of ts) if (t.alive && t.row === 'back') { const fr = foesOf(u).find(f => f.row !== 'back'); if (fr) await MECH_EFF.slam({ u, ts: [t], e: { pow: .3 } }); else { await moveTo(t, t.x - 140); t.row = 'front'; } } };
MECH_ETXT.pull = () => 'arka sıradaki hedefi öne çeker (öndekiyle çarpıştırarak)';
TRIG_OWNER.collide = 'src'; TRIGN.collide = 'İki düşmanı çarpıştırdığında';

/* ===================== SAVAŞ DEMİRCİSİ ===================== */
// parça kendinde: shard:fire / shard:ice / shard:bone. Hedefin saldırı elementi parçanın türünü belirler (fiziksel → kemik)
const SHARDN = { fire: 'Ateş özü', ice: 'Buz kıymığı', bone: 'Kemik' }, SHARDC = { fire: '#ff7a3a', ice: '#7fd8ff', bone: '#e8e0c8' };
const shardOf = t => t && (t.attEl === 'fire' || (t.weak || []).includes('ice')) ? 'fire' : t && (t.attEl === 'ice' || (t.weak || []).includes('fire')) ? 'ice' : 'bone';
MECH_EFF.shard = async ({ u, ts, e }) => { for (const t of ts.slice(0, 1)) { const k = e.k || shardOf(t); cntAdd(u, 'shard', e.n || 1, k); popup(u, '+' + (e.n || 1) + ' ' + SHARDN[k], SHARDC[k], 14); } };
MECH_ETXT.shard = e => e.to === 'self' ? '+' + (e.n || 1) + ' ' + SHARDN[e.k || 'bone'].toLocaleLowerCase('tr') : 'hedeften ' + (e.n || 1) + ' ' + (e.k ? SHARDN[e.k].toLocaleLowerCase('tr') : 'parça') + ' koparır';
// dövme: bütün parçaları harcar, birkaç tur süren silah: ateş → yanık ve ek ateş hasarı, buz → yavaşlatma, kemik → zırh delme
MECH_EFF.forge = async ({ u, e }) => {
  const f = { fire: cnt(u, 'shard', 'fire'), ice: cnt(u, 'shard', 'ice'), bone: cnt(u, 'shard', 'bone') }, n = f.fire + f.ice + f.bone;
  if (!n) { popup(u, 'Parça yok', '#8e98c4', 14); return; }
  u.cnt.shard = {}; u.forged = Object.assign(f, { t: (e.turns || 3) + fl(u, 'forgeTurns') });
  popup(u, 'Silah dövüldü · ' + n + ' parça', '#ffb14a', 18); fxXY('n_boom', unitX(u), unitY(u) - 50, 1.3, .5, 1); sfx('mace', .6); sfx('fire', .4);
};
MECH_ETXT.forge = e => 'bütün parçalarını harcayıp ' + (e.turns || 3) + ' tur süren bir silah döver: her ateş özü vuruşlarına %4 ateş hasarı ve yanık şansı, her buz kıymığı %10 yavaşlatma şansı, her kemik %5 zırh delme katar';
async function forgedHit(u, t) {
  const F = u.forged; if (!F || !t.alive) return; const m = 1 + fl(u, 'forgePow');
  if (F.fire) { if (Math.random() < .12 * F.fire * m) applySt(t, { st: [['burn', 1, 2]] }, u); }
  if (F.ice && Math.random() < .1 * F.ice * m) applySt(t, { st: [['slow', 1, 2]] }, u);
}
CNTN.shard = 'parça';

/* ===================== LANET YUTUCU ===================== */
// lanet kendinde (cnt curse). Her lanet +%5 hasar (cursePow ile artar), her turunun başında canının %1'ini yakar
const CURSE_MAX = 10;
const curseCap = u => CURSE_MAX + fl(u, 'curseCap');
function curseAdd(u, n) { const c = Math.min(curseCap(u), cnt(u, 'curse') + n); cntSet(u, 'curse', c); }
MECH_EFF.devour = async ({ u, ts, e }) => {
  let n = 0;
  if (e.from === 'allies' || e.from === 'all') for (const h of (u.side === 'p' ? G.bt.heroes : G.bt.foes).filter(h => h.alive)) for (const k of BADST) if (h.st[k]) { delete h.st[k]; n++; }
  if (e.from === 'target' || e.from === 'all') for (const t of ts) for (const k of Object.keys(t.st || {})) if (!BADST.includes(k)) { delete t.st[k]; n++; }
  n += e.n || 0; if (!n) { popup(u, 'Yutacak etki yok', '#8e98c4', 14); return; }
  curseAdd(u, n); popup(u, '+' + n + ' lanet', '#b07aff', 16); fxAt(u, 'black', 1.1); sfx('magic-dark', .5); await emit('devour', { src: u, n });
};
MECH_ETXT.devour = e => e.from === 'none' ? '+' + (e.n || 1) + ' lanet alırsın' : (e.from === 'allies' ? 'takımının bütün kötü etkilerini' : e.from === 'target' ? 'hedefin bütün güçlendirmelerini' : 'takımının kötü etkilerini ve hedefin güçlendirmelerini') + ' yutar, her biri bir lanet olur' + (e.n ? ' (+' + e.n + ' lanet)' : '');
MECH_EFF.spread = async ({ u, e }) => {
  const have = cnt(u, 'curse'), n = Math.min(have, e.n || have); if (!n) { popup(u, 'Lanet yok', '#8e98c4', 14); return; }
  cntSet(u, 'curse', have - n); const foes = foesOf(u), L = e.st || ['burn', 'poison', 'bleed', 'atkdn', 'defdn', 'slow'];
  for (let i = 0; i < n; i++) { const t = pick(foes), k = pick(L); if (t) { t.st[k] = Math.max(t.st[k] || 0, e.dur || 2); popup(t, ST[k].n, ST[k].c, 14); } }
  fxXY('n_poison', unitX(u) + 200, unitY(u) - 60, 2, .5, 1); sfx('poison', .5);
};
MECH_ETXT.spread = e => (e.n ? e.n : 'bütün') + ' lanetini düşmanlara dağıtır: her lanet rastgele bir düşmana ' + (e.dur || 2) + ' turluk bir kötü etki olur';
MECH_EFF.curseBurst = async ({ u, ts, e }) => { const n = cnt(u, 'curse'); if (!n) return; cntSet(u, 'curse', 0); for (const t of ts) await mechHit(u, t, n * (e.k || .25), 'dark', '#b07aff', 'Lanet Patlaması'); };
MECH_ETXT.curseBurst = e => 'bütün lanetlerini patlatır: lanet başına ×' + (e.k || .25) + ' karanlık hasar';
CNTN.curse = 'lanet'; TRIG_OWNER.devour = 'src'; TRIGN.devour = 'Lanet yuttuğunda';

/* ===================== NİYET OKUYUCU ===================== */
const INT_BAD = ['skill', 'charge', 'heal', 'summon'];
MECH_EFF.interrupt = async ({ u, ts, e }) => {
  for (const t of ts) {
    if (!t.alive) continue;
    if (t.charging || (t.intent && INT_BAD.includes(t.intent.kind))) {
      t.charging = null; t.intent = { kind: 'attack', spec: { pow: .6 } }; popup(t, 'BÖLÜNDÜ!', '#3ff0c8', 20); fxXY('n_spark', unitX(t), unitY(t) - unitH(t) * .6, 1.4, .4, 1); sfx('sword-1', .5);
      if (e.dur) applySt(t, { st: [['stun', 1, e.dur]] }, u); await emit('interrupt', { src: u, tgt: t });
    }
  }
};
MECH_ETXT.interrupt = e => 'hedef yetenek, güç toplama, iyileşme ya da çağırmaya hazırlanıyorsa onu böler; hedef zayıf bir saldırıyla yetinir' + (e.dur ? ' ve ' + e.dur + ' tur sersemler' : '');
MECH_EFF.riposte = async ({ u, e }) => { u.riposte = { pow: e.pow || 1, n: e.turns || 1, cut: e.cut ?? .7 }; popup(u, 'Karşılık hazır', '#3ff0c8', 15); };
MECH_ETXT.riposte = e => (e.turns || 1) + ' tur boyunca ilk gelen saldırının hasarını ' + pctT(e.cut ?? .7) + ' azaltır ve ×' + (e.pow || 1) + ' güçle karşılık verir';
MECH_EFF.read = async ({ ts, e }) => { for (const t of ts) { cntAdd(t, 'read', e.n || 1); popup(t, '👁 Okundu', '#3ff0c8', 14); } };
MECH_ETXT.read = e => (e.to === 'allFoes' ? 'bütün düşmanların' : e.to === 'randFoe' ? 'rastgele bir düşmanın' : 'hedefin') + ' niyetini okur (+' + (e.n || 1) + ' okuma: okunan düşmana her okuma +%8 kritik şansı)';
TRIG_OWNER.interrupt = 'src'; TRIGN.interrupt = 'Bir düşmanı böldüğünde'; CNTN.read = 'okuma';

/* ===================== ORTAK ===================== */
// mekanik vuruş: kahramanı yürütmeden hedefe ek hasar (pasif tetikleri için)
MECH_EFF.zap = async ({ u, ts, e }) => { for (const t of ts) await mechHit(u, t, e.pow || .3, e.el || 'phys', e.el && EL[e.el] ? EL[e.el].c : '#ffd98a'); };
MECH_ETXT.zap = e => (e.to === 'allFoes' ? 'tüm düşmanlara ' : e.to === 'randFoe' ? 'rastgele bir düşmana ' : '') + '×' + (e.pow || .3) + ' ' + (e.el && EL[e.el] && e.el !== 'phys' ? EL[e.el].n.toLocaleLowerCase('tr') + ' ' : '') + 'ek hasar';

/* ===================== ORTAK KANCALAR ===================== */
// yeni etki türleri runEffect ve effectText'e bağlanır
{ const _re = runEffect; runEffect = async function (u, e, base, ctx, skill) { if (MECH_EFF[e.t]) { if (!G.bt) return; return MECH_EFF[e.t]({ u, ts: targetsFor(u, e, base), e, ctx, skill }); } return _re.apply(this, arguments); }; }
{ const _et = effectText; effectText = function (e) { if (MECH_ETXT[e.t] && !e.txt) { const c = e.if ? e.if.map(condText).join(' ve ') : ''; return (c ? c.charAt(0).toLocaleLowerCase('tr') + c.slice(1) + ': ' : '') + MECH_ETXT[e.t](e); } return _et.apply(this, arguments); }; }
// ek koşullar
{ const _mt = mtest; mtest = function (c, u, t, ctx) {
  if (c.oath) return !!(u.oath);
  if (c.ghosts) return (u.ghosts || []).length >= c.ghosts;
  if (c.forged) return !!u.forged;
  if (c.anyBad) { const T = c.on === 'self' ? u : t; return !!T && BADST.some(k => T.st[k]); }
  return _mt.apply(this, arguments);
}; }
{ const _ct = condText; condText = function (c) {
  if (c.oath) return 'Yeminin sürerken'; if (c.ghosts) return 'En az ' + c.ghosts + ' hayaletin varken'; if (c.forged) return 'Dövülmüş silahın varken';
  if (c.anyBad) return (c.on === 'self' ? 'Üstünde' : 'Hedefte') + ' kötü bir etki varsa';
  return _ct.apply(this, arguments);
}; }
// hasar çarpanları: borç, lanet, kemik parçası (zırh delme), okunmuş niyet, arka sıra
{ const _ch = calcHit; calcHit = function (a, t, spec, el) {
  const r = _ch.apply(this, arguments); if (!r || r.miss || !r.d) return r;
  let m = 1;
  if (cnt(a, 'debt') && fl(a, 'debtPow')) m *= 1 + Math.min(.8, fl(a, 'debtPow') * cnt(a, 'debt') / a.maxHp * 10);
  if (cnt(a, 'curse')) m *= 1 + cnt(a, 'curse') * (.05 + fl(a, 'cursePow'));
  if (a.forged && a.forged.bone) m *= 1 + .05 * a.forged.bone * (1 + fl(a, 'forgePow'));
  if (a.forged && a.forged.fire) m *= 1 + .04 * a.forged.fire * (1 + fl(a, 'forgePow'));
  if (cnt(a, 'oath') && fl(a, 'oathPow')) m *= 1 + cnt(a, 'oath') * fl(a, 'oathPow');
  if (t.row === 'back' && fl(a, 'backPow')) m *= 1 + fl(a, 'backPow');
  if (cnt(t, 'read') && !r.crit && Math.random() < cnt(t, 'read') * (.08 + fl(a, 'readCrit'))) { r.crit = true; m *= 1.6; }
  if (m !== 1) r.d = Math.max(1, Math.round(r.d * m));
  return r;
}; }
// gelen hasar: karşılık, yankı kalkanı, borca yazma (battle.js dmgIn'i çağırır)
dmgIn = function (t, d, src, raw) {
  if (raw || !t || d <= 0) return d;
  if (t.riposte && src && src.side !== t.side) { const R = t.riposte; d = Math.round(d * (1 - R.cut)); if (--R.n <= 0) t.riposte = null; t._ripo = { pow: R.pow * (1 + fl(t, 'ripostePow')), src }; }
  if (fl(t, 'echoGuard') && cnt(t, 'echo')) d = Math.round(d * (1 - fl(t, 'echoGuard')));
  if (fl(t, 'debtShare')) { const k = Math.round(d * fl(t, 'debtShare')); d -= k; debtAdd(t, k); }
  return d;
};
// vuruş sonrası: dövülmüş silah ve parça koparma (yalnız gerçek vuruşlar), karşılık
{ const _old = typeof mechAfterHit === 'function' ? mechAfterHit : null; mechAfterHit = async function (u, t, r, el) {
  if (_old) await _old.apply(this, arguments);
  if (u.forged) await forgedHit(u, t);
  if (u.side === 'p' && fl(u, 'shardHit') && Math.random() < fl(u, 'shardHit')) await MECH_EFF.shard({ u, ts: [t], e: {} });
  if (t._ripo && t.alive && u.alive) { const R = t._ripo; t._ripo = null; popup(t, 'KARŞILIK', '#3ff0c8', 18); await mechHit(t, u, R.pow, 'phys', '#3ff0c8', 'Karşılık'); }
}; }
// tur kancaları: hüküm saati, borç vadesi, lanet yakması, yemin, dövme süresi; tur sonunda hayaletler
{ const _tt = takeTurn; takeTurn = async function (u) {
  const bt = G.bt;
  if (bt && u.alive && cnt(u, 'doom')) { cntAdd(u, 'doom', -1); if (cnt(u, 'doom') <= 0) { await doomBlow(u, 1); if (!u.alive) return; } else popup(u, '⌛ ' + cnt(u, 'doom'), '#b07aff', 14); }
  if (bt && u.alive && u.side === 'p') {
    await debtDue(u);
    if (cnt(u, 'curse')) { const c = Math.ceil(u.maxHp * .01 * cnt(u, 'curse') * (1 - fl(u, 'curseDrain'))); if (u.hp > c + 1) await dealRaw(u, c, '#b07aff', 'Lanet', true); }
    await oathTick(u);
    if (u.forged && --u.forged.t <= 0) { u.forged = null; popup(u, 'Silah dağıldı', '#8e98c4', 14); }
  }
  if (!u.alive) return;
  await _tt.apply(this, arguments);
  if (G.bt && u.alive && u.side === 'p') await ghostsAct(u);
}; }
// eylem kaydı: son yetenek (hayaletler için), yemin ihlali
{ const _pf = perform; perform = async function (u, act) {
  if (u && u.side === 'p' && act) { oathCheck(u, act); if (act.kind === 'skill' && act.skill && act.skill.do && act.skill.do.some(e => e.t === 'dmg')) u.lastSkill = act.skill; }
  return _pf.apply(this, arguments);
}; }
// ruh kullanan kahraman: ölen her düşmandan 1 ruh alır (Ruh Kapanı gibi pasifler buna ek verir)
const soulUser = h => (h._su ??= (h.skills || []).some(s => JSON.stringify(s.do || []).match(/"t":"(ghost|soulHit|soul)"/)));
// ölüm: yeminin "kan dökeceğim" sayacı, sancak ruhları (soulKill bayrağı olan herkes, öldüren kim olursa olsun)
{ const _ku = killUnit; killUnit = async function (u) {
  const r = await _ku.apply(this, arguments);
  const bt = G.bt; if (!bt || u.alive) return r;
  if (u.side === 'e') for (const h of bt.heroes.filter(h => h.alive)) {
    if (h.oath) h.oath.killed++;
    { const n = (soulUser(h) ? 1 : 0) + fl(h, 'soulKill'); if (n) { cntAdd(h, 'soul', n); popup(h, '+' + n + ' ruh', '#a8f0ff', 14); } }
    if (fl(h, 'debtKill') && cnt(h, 'debt')) await debtPay(h, h.maxHp * fl(h, 'debtKill'), 'öldürme');
  }
  return r;
}; }
// savaş biterken kalan borç kahramanın canından düşer (en az 1 can kalır); geçici durumlar silinir
{ const _fn = finish; finish = async function (r) {
  const bt = G.bt; if (bt) for (const h of bt.heroes) { const d = cnt(h, 'debt'); if (d && h.alive) h.hp = Math.max(1, h.hp - d); h.ghosts = null; h.forged = null; h.oath = null; }
  return _fn.apply(this, arguments);
}; }

/* ===================== GÖSTERGELER ===================== */
// kahraman kartında ağaç sayaçları (borç ve vadesi, yemin, ruh, hayalet, parça, silah, lanet, yankı, karşılık)
function heroMechChips(u) {
  const a = [], c = (cls, t, tip) => '<span class="hm ' + cls + '" data-tx="' + txa(tip) + '">' + t + '</span>';
  if (cnt(u, 'echo')) a.push(c('echo', '〰 ' + cnt(u, 'echo'), 'Bekleyen yankı: sonraki turunda patlar'));
  if (cnt(u, 'debt')) a.push(c('debt', '⛓ ' + cnt(u, 'debt') + ' · ' + cnt(u, 'debtT') + 't', 'Kan borcu: ' + cnt(u, 'debt') + ' can, ' + cnt(u, 'debtT') + ' tur sonra bir anda gelir. Öldürmeler ve Tahsilat öder.'));
  if (u.oath) a.push(c('oath' + (u.oath.broken ? ' bad' : ''), '✦ ' + OATHN[u.oath.k] + ' · ' + u.oath.n, 'Yemin: ' + OATHD[u.oath.k] + ' ödül alırsın. Kalan tur: ' + u.oath.n));
  if (cnt(u, 'oath')) a.push(c('oath', '✓ ' + cnt(u, 'oath'), 'Bu savaşta tutulan yemin'));
  if (cnt(u, 'soul')) a.push(c('soul', '☽ ' + cnt(u, 'soul'), 'Ruh: hayalet çağırmak ve Ruh Patlaması için harcanır'));
  if (u.ghosts && u.ghosts.length) a.push(c('soul', '👻 ' + u.ghosts.length, 'Hayalet savaşçı: her turunun sonunda son yeteneğini tekrarlar'));
  for (const k of ['fire', 'ice', 'bone']) if (cnt(u, 'shard', k)) a.push(c('sh-' + k, '◆ ' + cnt(u, 'shard', k), SHARDN[k] + ': Döv ile silaha dönüşür'));
  if (u.forged) a.push(c('forge', '⚒ ' + u.forged.t + 't', 'Dövülmüş silah: ' + u.forged.fire + ' ateş özü, ' + u.forged.ice + ' buz kıymığı, ' + u.forged.bone + ' kemik'));
  if (cnt(u, 'curse')) a.push(c('curse', '☠ ' + cnt(u, 'curse'), 'Lanet: her biri +%' + Math.round((.05 + fl(u, 'cursePow')) * 100) + ' hasar, her tur canının %1\'ini yakar'));
  if (u.riposte) a.push(c('ripo', '⚔ karşılık', 'Gelen ilk saldırıya karşılık verirsin'));
  return a.join('');
}
{ const _ub = updBattleUI; updBattleUI = function () {
  _ub.apply(this, arguments); const bt = G.bt; if (!bt) return;
  bt.heroes.forEach((u, i) => { const el = $('hc' + i); if (!el) return; let m = el.querySelector('.hcm'); if (!m) { m = document.createElement('div'); m.className = 'hcm'; const ci = el.querySelector('.hci'); if (!ci) return; ci.appendChild(m); }
    const s = heroMechChips(u); if (m._s !== s) { m._s = s; m.innerHTML = s; } });
}; }
// düşmanın üstünde hüküm saati
{ const _df = drawFoeMarks; drawFoeMarks = function (c, u, x, by) {
  _df.apply(this, arguments); const n = cnt(u, 'doom'); if (!n || !u.alive) return;
  const y = by - 26 - foeLift(u) - 4, X = x + 62 + Math.min(60, u.name.length * 3);
  c.save(); c.fillStyle = 'rgba(30,12,52,.92)'; c.beginPath(); c.arc(X, y, 12, 0, TAU); c.fill(); c.strokeStyle = '#b07aff'; c.lineWidth = 2; c.stroke();
  c.strokeStyle = '#e8d8ff'; c.beginPath(); c.arc(X, y, 12, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, n / 4)); c.stroke();
  c.restore(); label(c, '⌛' + n, X, y + 4, '#e8d8ff', 11);
}; }
// hedef kartında hüküm ve okuma
{ const _fd = fiDyn; fiDyn = function (h) {
  let s = _fd.apply(this, arguments);
  if (cnt(h, 'doom')) s = '<div class="fi-mech" style="--c:#b07aff"><b>⌛ Hüküm · ' + cnt(h, 'doom') + ' tur</b><span>Patlayınca ×' + (+h.doomP || 0).toFixed(2) + ' karanlık hasar</span></div>' + s;
  if (cnt(h, 'read')) s += '<div class="fi-mech" style="--c:#3ff0c8"><b>👁 Okundu · ' + cnt(h, 'read') + '</b><span>Bu düşmana kritik şansın artar</span></div>';
  return s;
}; }
