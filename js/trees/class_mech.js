/* ================= SINIF MOTORU (Savaşçı dışındaki 9 sınıf) =================
   Ortak yeni etkiler: yük biriktir/harca, dost iyileştir/dirilt/arındır, işaret, durum patlatma, buz birikimi,
   arka sıraya sıçrama, can harcama, totem ve evcil hayvanlar, mevsim döngüsü. Savaşçı motorundaki (warrior_mech.js)
   yankı, hüküm, borç, yemin, ruh, çarpışma, dövme, lanet ve niyet parçaları da kullanılır. */

// sayaç adları (kahraman kartında ve açıklamalarda)
Object.assign(CNTN, { blood: 'kan', combo: 'kombo puanı', ki: 'ki', arcane: 'arkan yükü', faith: 'inanç', aim: 'nişan', mark: 'işaret', chill: 'ayaz',
  hex: 'büyü', fury: 'girdap', resolve: 'kararlılık', sunder: 'yarık', season: 'mevsim', venom: 'zehir yükü', shadow: 'gölge' });
const resName = () => (G.p && CLS[G.p.cls] && CLS[G.p.cls].res) || 'kaynak';
const rageCls = () => !G.p || !CLS[G.p.cls] || CLS[G.p.cls].rage;
MECH_ETXT.rage = e => (e.n > 0 ? '+' : '') + (rageCls() ? e.n : '%' + e.n) + ' ' + resName();
// Öfke dışındaki kaynaklarda 'rage' n puanı havuzun %n'i kadardır
MECH_EFF.rage = async ({ u, e }) => { const v = CLS[u.cls] && !CLS[u.cls].rage ? Math.round(u.maxMp * e.n / 100) : e.n; u.mp = Math.max(0, Math.min(u.maxMp, u.mp + v)); };
// 'rage' etkisi her sınıfın kaynağını doldurur (Öfke, Mana, Odak…); metni sınıfın kaynak adıyla yazılır (warrior_mech effectText sarmalayıcısı MECH_ETXT'e bakar)

// ---- hedefler: takım, en yaralı dost, düşmüş dost ----
{ const _tf = targetsFor; targetsFor = function (u, e, base) {
  if (!G.bt) return [];
  const mine = (u.side === 'p' ? G.bt.heroes : G.bt.foes);
  if (e.to === 'allies') return mine.filter(h => h.alive);
  if (e.to === 'lowAlly') return mine.filter(h => h.alive).sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp).slice(0, 1);
  if (e.to === 'dead') return mine.filter(h => !h.alive).slice(0, 1);
  return _tf.apply(this, arguments);
}; }
Object.assign(TOW, { allies: 'bütün takımına', lowAlly: 'en yaralı dostuna', dead: 'düşen dostuna', one: 'hedefe' });

// ---- yük: biriktir ve harca ----
MECH_EFF.gain = async ({ u, e }) => { const m = e.max || 5, v = Math.min(m, cnt(u, e.key) + (e.n || 1)); cntSet(u, e.key, v); popup(u, (CNTN[e.key] || e.key) + ' ' + v, '#ffd98a', 14); };
MECH_ETXT.gain = e => '+' + (e.n || 1) + ' ' + (CNTN[e.key] || e.key) + ' (en fazla ' + (e.max || 5) + ')';
MECH_EFF.spendHit = async ({ u, ts, e }) => {
  const n = cnt(u, e.key); if (n < (e.min || 1)) { popup(u, 'Yeterli ' + (CNTN[e.key] || e.key) + ' yok', '#8e98c4', 14); return; }
  cntSet(u, e.key, 0);
  for (const t of ts) if (t.alive) await doSpec(u, { pow: +(e.k * n).toFixed(2), el: e.el || 'phys', tgt: 'one', hits: 1 }, null, t);
};
MECH_ETXT.spendHit = e => 'bütün ' + (CNTN[e.key] || e.key) + ' yükünü harcar: her biri için ×' + e.k + ' ' + (e.el && e.el !== 'phys' && EL[e.el] ? EL[e.el].n.toLocaleLowerCase('tr') + ' ' : '') + 'hasar' + (e.min > 1 ? ' (en az ' + e.min + ' gerekir)' : '');

// ---- dost: iyileştir, dirilt, arındır ----
const healPow = (u, pow) => pow * (u.atk * .95 + u.lvl * 4) * (1 + ((u.pv && u.pv.heal) || 0));
MECH_EFF.mend = async ({ u, ts, e }) => { for (const t of ts) if (t.alive && t.side === u.side) await healUnit(t, healPow(u, e.pow || 1)); };
MECH_ETXT.mend = e => (e.to ? TOW[e.to] + ' ' : '') + '×' + (e.pow || 1) + ' güçle can verir';
MECH_EFF.revive = async ({ u, ts, e, ctx }) => {
  const L = (ctx && ctx.picked && !ctx.picked.alive ? [ctx.picked] : []).concat((u.side === 'p' ? G.bt.heroes : G.bt.foes).filter(h => !h.alive)).slice(0, 1);
  for (const t of L) { t.alive = true; t.hp = Math.round(t.maxHp * (e.v || .4)); t.anim = null; popup(t, 'Dirildi!', '#fff2b0', 19); fxAt(t, 'beam', 1.3); sfx('magic-holy-1'); }
  if (!L.length) popup(u, 'Düşen dost yok', '#8e98c4', 14);
};
MECH_ETXT.revive = e => 'düşen bir dostu canının ' + pctPos(e.v || .4) + ' ile diriltir';
MECH_EFF.purify = async ({ ts }) => { for (const t of ts) { let n = 0; for (const k of BADST) if (t.st[k]) { delete t.st[k]; n++; } if (n) popup(t, 'Arındı', '#fff', 15); } };
MECH_ETXT.purify = e => (e.to ? TOW[e.to] + ' ' : '') + 'bütün kötü etkileri temizler';

// ---- işaret: işaretli düşmana takımın her vuruşu işaret başına +%10 ----
MECH_EFF.mark = async ({ ts, e }) => { for (const t of ts) { cntSet(t, 'mark', Math.min(5, cnt(t, 'mark') + (e.n || 1))); markAt(...regionXY(t, 'torso'), '#ff9a3a', 15); } };
MECH_ETXT.mark = e => (e.n || 1) + ' av işareti koyar (işaretli düşmana her vuruş işaret başına +%10, en fazla 5)';
// büyü (hex): düşmanda birikir, her biri o düşmanın aldığı hasarı %6 artırır
MECH_EFF.hex = async ({ ts, e }) => { for (const t of ts) { cntSet(t, 'hex', Math.min(8, cnt(t, 'hex') + (e.n || 1))); popup(t, '✶ ' + cnt(t, 'hex'), '#b07aff', 14); } };
MECH_ETXT.hex = e => '+' + (e.n || 1) + ' büyü (her büyü düşmanın aldığı hasarı %6 artırır, en fazla 8)';
// yarık (sunder): düşmanın savunmasını yük başına %8 düşürür
MECH_EFF.sunder = async ({ ts, e }) => { for (const t of ts) { cntSet(t, 'sunder', Math.min(5, cnt(t, 'sunder') + (e.n || 1))); popup(t, '⛬ ' + cnt(t, 'sunder'), '#ffb14a', 14); } };
MECH_ETXT.sunder = e => '+' + (e.n || 1) + ' zırh yarığı (her biri hedefe vuruşları %8 artırır, en fazla 5)';
{ const _ch = calcHit; calcHit = function (a, t, spec, el) {
  const r = _ch.apply(this, arguments); if (!r || r.miss || !r.d || !t) return r;
  let m = 1;
  if (cnt(t, 'mark') && a.side !== t.side) m *= 1 + .1 * cnt(t, 'mark');
  if (cnt(t, 'hex')) m *= 1 + .06 * cnt(t, 'hex');
  if (cnt(t, 'sunder')) m *= 1 + .08 * cnt(t, 'sunder');
  if (fl(a, 'lowHpPow') && a.hp < a.maxHp * .5) m *= 1 + fl(a, 'lowHpPow');
  if (fl(a, 'execPow') && t.hp < t.maxHp * .3) m *= 1 + fl(a, 'execPow');
  if (fl(a, 'holyUndead') && /Ölümsüz|Ruh/.test(ftype(t))) m *= 1 + fl(a, 'holyUndead');
  if (m !== 1) r.d = Math.max(1, Math.round(r.d * m));
  return r;
}; }
Object.assign(FLAGTXT, { lowHpPow: v => 'canın yarının altındayken ' + pctT(v) + ' daha çok hasar', execPow: v => 'canı %30\'un altındaki düşmanlara ' + pctT(v) + ' daha çok hasar',
  holyUndead: v => 'ölümsüzlere ve ruhlara ' + pctT(v) + ' daha çok hasar', healPow: v => 'iyileştirmelerin ' + pctT(v) + ' güçlü', totemTurns: v => 'totemlerin ' + v + ' tur daha kalır', petPow: v => 'evcil hayvanın ' + pctT(v) + ' daha sert ısırır' });
MECH_FN.flag = async ({ u, e }) => { u.fl = u.fl || {}; u.fl[e.k] = (u.fl[e.k] || 0) + e.v; if (e.k === 'healPow') { u.pv = Object.assign({}, u.pv); u.pv.heal = (u.pv.heal || 0) + e.v; } };

// ---- durumları patlat: kalan her tur ×pow hasar ----
const DOTS = ['burn', 'poison', 'bleed'];
MECH_EFF.detonate = async ({ u, ts, e }) => {
  for (const t of ts) { if (!t.alive) continue; const ks = e.k === 'dots' ? DOTS : [e.k]; let n = 0; for (const k of ks) if (t.st[k]) { n += t.st[k]; delete t.st[k]; }
    if (!n) { popup(t, 'Patlatacak etki yok', '#8e98c4', 14); continue; }
    fxXY(e.k === 'burn' ? 'n_boom' : e.k === 'poison' ? 'n_poison' : 'n_blood', unitX(t), unitY(t) - unitH(t) * .5, tSize(t), .5, 1);
    await mechHit(u, t, (e.pow || .4) * n, e.el || (e.k === 'burn' ? 'fire' : 'phys'), ST[ks[0]] ? ST[ks[0]].c : '#fff', 'Patlama'); }
};
MECH_ETXT.detonate = e => 'hedefteki ' + (e.k === 'dots' ? 'yanık, zehir ve kanamayı' : (ST[e.k] ? ST[e.k].n : e.k) + ' etkisini') + ' patlatır: kalan her tur için ×' + (e.pow || .4) + ' hasar';
// ayaz: 3'e ulaşınca hedef donar
MECH_EFF.chill = async ({ u, ts, e }) => { for (const t of ts) { if (!t.alive) continue; cntAdd(t, 'chill', e.n || 1); if (cnt(t, 'chill') >= 3) { cntSet(t, 'chill', 0); t.st.freeze = Math.max(t.st.freeze || 0, 1); popup(t, 'DONDU', '#7fd8ff', 18); fxAt(t, 'ice', 1.2); } else popup(t, '❄ ' + cnt(t, 'chill'), '#7fd8ff', 14); } };
MECH_ETXT.chill = e => '+' + (e.n || 1) + ' ayaz (3 ayazda hedef 1 tur donar)';
// arkadaki: hedefin arkasındaki (ya da yanındaki) bir düşmana da vurur
MECH_EFF.behind = async ({ u, ts, e }) => { const t0 = ts[0]; const o = foesOf(u).filter(f => f !== t0).sort((a, b) => (b.row === 'back') - (a.row === 'back'))[0]; if (o) { cutAt(...aimXY(o, null), 0, 120, '#ffb14a', 2); await mechHit(u, o, e.pow || .5, e.el || 'phys', '#ffb14a', 'Delip geçti'); } };
MECH_ETXT.behind = e => 'arkadaki bir düşmana da ×' + (e.pow || .5) + ' hasar (delip geçer)';
// can harcama: canının bir kısmını öder (seni 1 canın altına indirmez), karşılığında yük kazanır
MECH_EFF.hpcost = async ({ u, e }) => { const d = Math.min(Math.round(u.maxHp * e.v), Math.max(0, u.hp - 1)); if (d) await dealRaw(u, d, '#a8243a', null, true); if (e.key) cntSet(u, e.key, Math.min(e.max || 5, cnt(u, e.key) + (e.n || 1))); };
MECH_ETXT.hpcost = e => 'canının ' + pctPos(e.v) + ' kadarını harcar' + (e.key ? ', +' + (e.n || 1) + ' ' + (CNTN[e.key] || e.key) : '');
// can emme: verilen hasarın bir kısmı can olur (vuruşa eklenir)
MECH_EFF.leech = async ({ u, ts, e }) => { for (const t of ts) if (t.alive) { const r = calcHit(u, t, { pow: e.pow || 1 }, e.el || 'dark'); if (r.miss) continue; const d = Math.max(1, r.d); await dealRaw(t, d, '#a8243a', 'Kan Emme'); await healUnit(u, d * (e.v || .5)); } };
MECH_ETXT.leech = e => '×' + (e.pow || 1) + ' ' + (e.el && EL[e.el] ? EL[e.el].n.toLocaleLowerCase('tr') + ' ' : 'karanlık ') + 'hasar, verdiğinin ' + pctPos(e.v || .5) + ' can olarak döner';

// ---- totemler ve evcil hayvanlar: her turunun sonunda kendiliğinden davranır ----
const TOTN = { heal: 'Şifa Totemi', fire: 'Ateş Totemi', ward: 'Kalkan Totemi', storm: 'Fırtına Totemi', bite: 'Kurt', treant: 'Ağaç Ruhu', spirit: 'Ata Ruhu' };
const TOTD = { heal: 'en yaralı dostuna ×{p} güçle can verir', fire: 'rastgele bir düşmana ×{p} ateş hasarı', ward: 'takımına 1 tur kalkan', storm: 'bütün düşmanlara ×{p} şimşek hasarı',
  bite: 'hedefine ×{p} hasar', treant: 'hedefine ×{p} hasar ve en yaralı dostuna ×{p} can', spirit: 'rastgele bir düşmana ×{p} karanlık hasar' };
MECH_EFF.totem = async ({ u, e }) => { u.totems = (u.totems || []).filter(x => x.kind !== e.kind || e.stack); u.totems.push({ kind: e.kind, n: (e.turns || 3) + fl(u, 'totemTurns'), pow: e.pow || .5 }); popup(u, TOTN[e.kind] + ' çağrıldı', '#9cf0c4', 16); fxAt(u, 'earth', 1); sfx('magic-faeriefire', .4); };
MECH_ETXT.totem = e => TOTN[e.kind] + ' (' + (e.turns || 3) + ' tur): her turunun sonunda ' + TOTD[e.kind].replace(/\{p\}/g, e.pow || .5);
async function totemsAct(u) {
  if (!u.totems || !u.totems.length || !u.alive) return;
  for (const T of u.totems) {
    if (!G.bt) return; const foes = foesOf(u), p = T.pow * (T.kind === 'bite' ? 1 + fl(u, 'petPow') : 1);
    if (T.kind === 'heal' || T.kind === 'treant') { const a = (u.side === 'p' ? G.bt.heroes : G.bt.foes).filter(h => h.alive).sort((x, y) => x.hp / x.maxHp - y.hp / y.maxHp)[0]; if (a && a.hp < a.maxHp) await healUnit(a, healPow(u, p)); }
    if (T.kind === 'ward') for (const a of (u.side === 'p' ? G.bt.heroes : G.bt.foes).filter(h => h.alive)) a.st.shield = Math.max(a.st.shield || 0, 1);
    if ((T.kind === 'fire' || T.kind === 'spirit' || T.kind === 'bite' || T.kind === 'treant') && foes.length) { const t = T.kind === 'bite' || T.kind === 'treant' ? foes[0] : pick(foes); fxXY(T.kind === 'fire' ? 'n_fire' : T.kind === 'spirit' ? 'n_dark' : 'n_hit', unitX(t), unitY(t) - unitH(t) * .5, 1.2, .4, 1); await mechHit(u, t, p, T.kind === 'fire' ? 'fire' : T.kind === 'spirit' ? 'dark' : 'phys', '#9cf0c4', TOTN[T.kind]); }
    if (T.kind === 'storm') for (const t of foes) await mechHit(u, t, p, 'thun', '#ffe24a', TOTN.storm);
  }
  u.totems.forEach(x => x.n--); u.totems = u.totems.filter(x => x.n > 0);
}
// mevsim döngüsü: her kullanımda bir sonraki mevsime geçer ve onun etkisini verir
const SEASN = ['İlkbahar', 'Yaz', 'Sonbahar', 'Kış'];
MECH_EFF.season = async ({ u, ts, e }) => {
  const s = cnt(u, 'season') % 4; cntSet(u, 'season', s + 1); const p = e.pow || .6; popup(u, SEASN[s], ['#7be07b', '#ff7a3a', '#ffb14a', '#7fd8ff'][s], 17);
  if (s === 0) for (const a of (u.side === 'p' ? G.bt.heroes : G.bt.foes).filter(h => h.alive)) await healUnit(a, healPow(u, p * .6));
  if (s === 1) for (const t of ts) await mechHit(u, t, p * 1.4, 'fire', '#ff7a3a', 'Yaz');
  if (s === 2) for (const t of foesOf(u)) applySt(t, { st: [['poison', 1, 3]] }, u);
  if (s === 3) for (const t of foesOf(u)) { applySt(t, { st: [['slow', 1, 2]] }, u); await mechHit(u, t, p * .6, 'ice', '#7fd8ff', 'Kış'); }
};
MECH_ETXT.season = e => 'sıradaki mevsimi çağırır: İlkbahar takımına ×' + +((e.pow || .6) * .6).toFixed(2) + ' can, Yaz hedefe ×' + +((e.pow || .6) * 1.4).toFixed(2) + ' ateş, Sonbahar bütün düşmanlara zehir, Kış bütün düşmanlara yavaşlık ve ×' + +((e.pow || .6) * .6).toFixed(2) + ' buz';

// ---- koşullar ----
{ const _mt = mtest; mtest = function (c, u, t, ctx) {
  if (c.ftype) return !!t && new RegExp(c.ftype).test(ftype(t));
  if (c.totems) return (u.totems || []).length >= c.totems;
  if (c.st && c.on === 'self') return !!u.st[c.st];
  return _mt.apply(this, arguments);
}; }
{ const _ct = condText; condText = function (c) {
  if (c.ftype) return 'Hedef ' + c.ftype.split('|').join(' ya da ') + ' ise'; if (c.totems) return 'En az ' + c.totems + ' totemin varken';
  if (c.st && c.on === 'self') return 'Üstünde ' + (ST[c.st] ? ST[c.st].n : c.st) + ' varken';
  return _ct.apply(this, arguments);
}; }

// ---- kaynak: Mana, Odak, Enerji… her yetenek bedeli havuzun yüzdesi; turda %7 dolar, düz vuruş %5 doldurur ----
const RES_COST = .7, RES_REGEN = .07, RES_HIT = .05;
{ const _ps = playerSkill; playerSkill = function (p, n) { const s = _ps.apply(this, arguments); if (!CLS[p.cls].rage && s.cost) s.cost = Math.max(1, Math.round(s.cost / 100 * p.maxMp * RES_COST)); return s; }; }
// yetenek nesnesine yapay zekâ işaretleri: iyileştirir / diriltir
{ const _ns = nodeSkill; nodeSkill = function () { const s = _ns.apply(this, arguments); const D = s.do || []; if (D.some(e => e.t === 'mend')) s.heal = 1; if (D.some(e => e.t === 'revive')) s.revive = .4; return s; }; }
// tur sonunda totemler
{ const _tt = takeTurn; takeTurn = async function (u) { await _tt.apply(this, arguments); if (G.bt && u.alive && u.side === 'p') await totemsAct(u); }; }
{ const _fn = finish; finish = async function () { const bt = G.bt; if (bt) for (const h of bt.heroes) h.totems = null; return _fn.apply(this, arguments); }; }

// ---- kahraman kartında yükler ve totemler, hedef kartında işaret/büyü/ayaz/yarık ----
const GENK = { blood: '#ff4a6a', combo: '#ffe24a', ki: '#ffb14a', arcane: '#b07aff', faith: '#ffd98a', aim: '#9cf0c4', fury: '#7fd8ff', resolve: '#ffb14a', venom: '#7cd24a', shadow: '#8e98c4' };
{ const _hc = heroMechChips; heroMechChips = function (u) {
  let s = _hc.apply(this, arguments);
  for (const k in GENK) if (cnt(u, k)) s += '<span class="hm" style="--c:' + GENK[k] + '" data-tx="' + txa(CNTN[k]) + '">' + CNTN[k] + ' ' + cnt(u, k) + '</span>';
  for (const T of u.totems || []) s += '<span class="hm" style="--c:#9cf0c4" data-tx="' + txa(TOTN[T.kind] + ': ' + TOTD[T.kind].replace(/\{p\}/g, T.pow)) + '">' + TOTN[T.kind] + ' ' + T.n + 't</span>';
  if (cnt(u, 'season')) s += '<span class="hm" style="--c:#7be07b">Sıradaki: ' + SEASN[cnt(u, 'season') % 4] + '</span>';
  return s;
}; }
{ const _fd = fiDyn; fiDyn = function (h) {
  let s = _fd.apply(this, arguments);
  const L = [['mark', '⌖ İşaret', '#ff9a3a', 'Takımın her vuruşu işaret başına +%10'], ['hex', '✶ Büyü', '#b07aff', 'Aldığı hasar büyü başına +%6'], ['chill', '❄ Ayaz', '#7fd8ff', '3 ayazda donar'], ['sunder', '⛬ Yarık', '#ffb14a', 'Vuruşlar yarık başına +%8']];
  for (const [k, n, c, d] of L) if (cnt(h, k)) s += '<div class="fi-mech" style="--c:' + c + '"><b>' + n + ' · ' + cnt(h, k) + '</b><span>' + d + '</span></div>';
  return s;
}; }

// ---- otomatik oyun: doğrudan hasar vermeyen tarif yeteneklerini de işe yaradıkları anda kullan ----
// (totem dik, yük harca, durumu patlat, karşılık duruşu, hayalet çağır, kendine güçlendirme)
function recipeUseful(u, s, f) {
  const D = s.do || [], has = t => D.find(e => e.t === t);
  if (!D.length || s.heal || s.revive || s.tgt === 'dead') return false;
  const tot = has('totem'); if (tot) return !(u.totems || []).some(x => x.kind === tot.kind);
  const sp = has('spendHit'); if (sp) return cnt(u, sp.key) >= (sp.min || 2);
  const det = has('detonate'); if (det) return !!f && (det.k === 'dots' ? DOTS : [det.k]).some(k => f.st[k] >= 2);
  if (has('riposte')) return !u.riposte;
  const gh = has('ghost'); if (gh) return cnt(u, 'soul') >= (gh.cost || 1) && (u.ghosts || []).length < (gh.max || 2);
  if (has('soulHit')) return cnt(u, 'soul') >= 2;
  if (has('curseBurst') || has('spread')) return cnt(u, 'curse') >= 3;
  if (has('echoBurst')) return cnt(u, 'echo') >= 2;
  if (has('debtHit') || has('debtHeal')) return cnt(u, 'debt') >= 1;
  if (has('oathHit')) return cnt(u, 'oath') >= 1;
  const g = has('gain'); if (g && !has('dmg')) return cnt(u, g.key) < 3;
  if (s.tgt === 'self' || s.tgt === 'allies') { const st = D.find(e => e.t === 'status'); return !st || !u.st[st.k]; }
  return false;
}
{ const _ac = autoChoose; autoChoose = function (u) {
  const a = _ac.apply(this, arguments);
  if (a.kind === 'skill' && (a.skill.heal || a.skill.revive)) return a;
  if (a.kind !== 'attack' && !(a.kind === 'skill' && Math.random() < .35)) return a;
  const bt = G.bt, foes = (u.side === 'p' ? bt.foes : bt.heroes).filter(x => x.alive), f = foes.slice().sort((x, y) => x.hp - y.hp)[0];
  const L = (u.skills || []).filter(s => s.do && (s.cost || 0) <= u.mp && !cdLeft(u, s) && recipeUseful(u, s, f));
  if (!L.length) return a;
  const s = pick(L);
  return { kind: 'skill', skill: s, target: s.tgt === 'self' || s.tgt === 'allies' ? u : f };
}; }
