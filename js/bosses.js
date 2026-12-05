/* ================= BÖLGE BOSSLARI: İMZA MEKANİKLERİ =================
   Her bölge bossunun kendine ait 1-3 mekaniği vardır. Her mekanik önceden haber verir ve bir karşılığı vardır:
   bölge kırmak, bölmek, savunmak, yardımcıları önce öldürmek, hızlı ve yoğun hasar vermek.
   Mekanikler MECH listesine 'b_<boss>_<tür>' anahtarıyla eklenir: savaş başında "Dikkat:" olarak duyurulur,
   düşman kartında açıklamasıyla görünür.

   Türler
   guard  Koruma Bağı   yardımcı çağırır; yardımcı yaşadıkça boss %50 az hasar alır          → önce yardımcıları öldür
   sig    İmza yeteneği  N turda bir güç toplar, sonraki turda ağır vurur; bölgesine bağlı    → bölgeyi kır (yetenek biter, 1 tur sersemler), böl ya da savun
   shift  Uyum           3 turda bir kendisine en son vurulan elemente dirençli olur           → elementini değiştir
   doom   Lanet Mührü    bir kahramanı işaretler: 3 tur sonra canının %40'ı kadar karanlık     → o kahraman sayaç bitmeden bossa canının %10'u kadar vurursa mühür kırılır
   drain  Kan Emme       verdiği hasarın %35'i kadar iyileşir                                  → Saldırı düşüklüğü ya da körlük varken ememez
   mirror Ayna Kalkanı   2 turda bir değişir: fiziksel ya da büyü hasarının %40'ını yansıtır   → yansıtmayan türle vur
   rage   Savaş Çığlığı  her turunda saldırısı %6 artar (en çok +%60)                         → bölge kırmak ya da bölmek 3 yığını siler
   swallow Yutma         bir kahramanı yutar (sersem, tur başına canının %6'sı); en çok 3 tur  → bossa canının %12'si kadar hasar ver, yutulan çıkar (tek kahramanken yutmaz, ağır vurur) */
const BKIT = {
  gruknar: { guard: { call: ['wolf'], n: 'Sürüyü Çağır' } },
  arachnea: { sig: { r: 'leg', n: 'Ağ Örme', every: 3, spec: { pow: .8, tgt: 'one', st: [['stun', .9, 2]] } } },
  ursok: { sig: { r: 'arm', n: 'Pençe Ezmesi', every: 3, spec: { pow: 2.4, tgt: 'one', el: 'earth' } }, rage: {} },
  mortis: { guard: { n: 'Kemik Muhafızlar' }, doom: { n: 'Mezar Mührü' } },
  grimnar: { sig: { r: 'arm', n: 'Örs Darbesi', every: 3, spec: { pow: 2.2, tgt: 'one', el: 'earth', st: [['stun', .5, 1]] } }, guard: { n: 'Cüce Muhafızlar' } },
  zahrazar: { shift: {}, sig: { r: 'head', n: 'Kum Fırtınası', every: 3, spec: { pow: 1.2, tgt: 'all', el: 'wind', st: [['blind', .6, 2]] } } },
  neferkhet: { doom: { n: 'Firavunun Laneti' }, guard: { n: 'Mumya Muhafızlar' } },
  vorgath: { swallow: { n: 'Bataklığın Ağzı' }, drain: {} },
  karnag: { rage: {}, guard: { n: 'Savaş Borusu' } },
  bruthak: { sig: { r: 'arm', n: 'Geçit Kırıcı', every: 3, spec: { pow: 2.4, tgt: 'one', st: [['defdn', .9, 2]] } }, rage: {} },
  nivara: { sig: { r: 'head', n: 'Buzul Nefesi', every: 3, spec: { pow: 1.1, tgt: 'all', el: 'ice', st: [['freeze', .35, 1]] } }, mirror: {} },
  ymir: { sig: { r: 'arm', n: 'Ayaz Yumruğu', every: 3, spec: { pow: 2.4, tgt: 'one', el: 'ice', st: [['slow', .9, 2]] } }, rage: {} },
  thalassor: { swallow: { n: 'Derinlerin Kucağı' }, sig: { r: 'arm', n: 'Dalga Dokunacı', every: 3, spec: { pow: 1.2, tgt: 'all', el: 'ice', st: [['slow', .6, 2]] } } },
  morvane: { guard: { n: 'Hayalet Tayfa' }, doom: { n: 'Kara Bayrak' } },
  malachar: { guard: { n: 'Ölümsüz Muhafızlar' }, drain: {} },
  ignaroth: { sig: { r: 'head', n: 'Kül Nefesi', every: 3, spec: { pow: 1.3, tgt: 'all', el: 'fire', st: [['burn', .7, 3]] } }, shift: {} },
  skyrend: { sig: { r: 'leg', n: 'Gök Dalışı', every: 3, spec: { pow: 1.3, tgt: 'all', el: 'thun', st: [['stun', .3, 1]] } }, mirror: {} },
  xylara: { mirror: {}, guard: { n: 'Kristal Dokumacılar' } },
  umbraxis: { doom: { n: 'Gölge Mührü' }, shift: {} },
  lycaon: { drain: {}, rage: {} },
  pyrovex: { sig: { r: 'head', n: 'Ejder Nefesi', every: 3, spec: { pow: 1.5, tgt: 'all', el: 'fire', st: [['burn', .8, 3]] } }, rage: {} },
  velthuzar: { doom: { n: 'Kıyamet Mührü' }, guard: { n: 'İblis Muhafızlar' }, sig: { r: 'head', n: 'Kıyamet Alevi', every: 4, spec: { pow: 1.4, tgt: 'all', el: 'fire', st: [['burn', .7, 3]] } } },
  xalatath: { shift: {}, mirror: {}, doom: { n: 'Hiçlik Mührü' } },
  azhrakal: { swallow: { n: 'Yıldız Yutan' }, doom: { n: 'Sonsuz Gece' }, shift: {} },
};
const BREGN = { head: 'başı', arm: 'kolu', leg: 'bacağı', torso: 'gövdesi' };
const BMECH = {
  guard: (k, o) => ({ n: o.n || 'Koruma Bağı', ic: '🔗', c: '#8ac8ff', d: 'Savaşın başında ve dört turda bir yardımcı çağırır. Yardımcıları yaşadıkça %50 az hasar alır: önce onları öldür.' }),
  sig: (k, o) => ({ n: o.n, ic: '✦', c: '#ff9a3a', d: o.every + ' turda bir güç toplar ve sonraki turda ' + (o.spec.tgt === 'all' ? 'bütün takıma' : 'bir kahramana') + ' ağır vurur. ' + (REGN[o.r] || o.r) + ' bölgesi kırılırsa bu yeteneği kullanamaz ve 1 tur sersemler; bölmek ya da savunmaya geçmek de işe yarar.' }),
  shift: () => ({ n: 'Uyum', ic: '◐', c: '#b07aff', d: 'Üç turda bir, kendisine en son vurulan elemente dirençli olur. Elementini değiştirerek vur.' }),
  doom: (k, o) => ({ n: o.n || 'Lanet Mührü', ic: '☠', c: '#ff4a8a', d: 'Dört turda bir bir kahramanı mühürler: 3 tur sonra canının %40\'ı kadar karanlık hasar alır. Mühürlü kahraman o sürede bossa kendi canının %10\'u kadar vurursa mühür kırılır.' }),
  drain: () => ({ n: 'Kan Emme', ic: '🩸', c: '#ff6a6a', d: 'Verdiği hasarın %35\'i kadar iyileşir. Üstünde Saldırı düşüklüğü ya da körlük varken ememez.' }),
  mirror: () => ({ n: 'Ayna Kalkanı', ic: '◈', c: '#ffe08a', d: 'İki turda bir değişir: ya fiziksel ya büyü hasarının %40\'ını saldırana yansıtır. Hangisi olduğu boss üstünde yazar.' }),
  rage: () => ({ n: 'Savaş Çığlığı', ic: '♨', c: '#ff6a4a', d: 'Her turunda saldırısı %6 artar (en çok +%60). Bir bölgesini kırmak ya da onu bölmek 3 yığını siler.' }),
  swallow: (k, o) => ({ n: o.n || 'Yutma', ic: '◉', c: '#9cf0c4', d: 'Dört turda bir bir kahramanı yutar: yutulan sersemler ve her tur canının %6\'sını kaybeder. Bossa canının %12\'si kadar hasar verilince ya da 3 tur sonra çıkar. Tek kahramanken yutmaz, ağır vurur.' }),
};
for (const k in BKIT) for (const t in BKIT[k]) MECH['b_' + k + '_' + t] = BMECH[t](k, BKIT[k][t]);
const bk = u => u && u.side === 'e' && BKIT[u.type] && u.mech && u.mech.some(m => m.startsWith('b_')) ? BKIT[u.type] : null;
const bossOf = h => G.bt && G.bt.foes.find(f => f.alive && bk(f));

// ---- başlangıç ----
{ const _mi = mechInit; mechInit = function (f) {
  _mi.apply(this, arguments);
  const K = BKIT[f.type]; if (!K || f.added) return;
  for (const t in K) f.mech.push('b_' + f.type + '_' + t);
  f.bT = 0; f.brage = 0; f.bmir = 'phys'; f.bshift = null;
}; }

// ---- boss turu: mekanikler sırayla; true dönerse tur harcanmıştır ----
{ const _mt = mechTurn; mechTurn = async function (u) {
  const K = bk(u); if (!K) return _mt.apply(this, arguments);
  const bt = G.bt, heroes = bt.heroes.filter(h => h.alive); u.bT++;
  // mühür sayaçları, yutulanlar, ayna, uyum, öfke: tur harcamaz
  for (const h of bt.heroes) if (h.bdoom && h.bdoom.src === u) { if (--h.bdoom.n <= 0) { const d = Math.round(h.maxHp * .4); h.bdoom = null; if (h.alive) { fxAt(h, 'black', 1.4); await dealRaw(h, d, '#ff4a8a', 'Mühür patladı'); } } else popup(h, '☠ ' + h.bdoom.n, '#ff4a8a', 16); }
  for (const h of bt.heroes) if (h.bswal && h.bswal.by === u) { if (--h.bswal.n <= 0 || !h.alive) swalFree(h, 'Kurtuldu'); else if (h.alive) await dealRaw(h, Math.round(h.maxHp * .06), '#9cf0c4', 'Sindiriliyor'); }
  if (K.mirror && u.bT % 2 === 0) { u.bmir = u.bmir === 'phys' ? 'magic' : 'phys'; popup(u, u.bmir === 'phys' ? '◈ Fiziksel yansıtır' : '◈ Büyü yansıtır', '#ffe08a', 17); setMsg(u.name + ': Ayna Kalkanı artık ' + (u.bmir === 'phys' ? 'fiziksel' : 'büyü') + ' hasarı yansıtıyor', 2.4); }
  if (K.shift && u.bT % 3 === 0 && u.blast && u.blast !== u.bshift) {
    if (u.bshift) u.res = u.res.filter(e => e !== u.bshift);
    u.bshift = u.blast; if (!u.res.includes(u.blast)) u.res.push(u.blast); u.weak = u.weak.filter(e => e !== u.blast);
    popup(u, '◐ ' + EL[u.blast].n + ' direnci', EL[u.blast].c, 17); setMsg(u.name + ' uyum sağladı: artık ' + EL[u.blast].n.toLocaleLowerCase('tr') + ' hasarına dirençli', 2.6);
  }
  if (K.rage) { u.brage = Math.min(10, (u.brage || 0) + 1); if (u.brage % 3 === 0) popup(u, '♨ +%' + u.brage * 6, '#ff6a4a', 15); }
  // tur harcayanlar
  if (K.guard && (u.bT === 1 || u.bT % 4 === 0) && !bt.foes.some(f => f.alive && f.added && f.bguard === u) && bt.foes.filter(f => f.alive).length < 5) {
    const pool = (K.guard.call || G.Z.mons || []).filter(k => EN[k] && !EN[k].rare && !EN[k].boss && !EN[k].fb); const t = pool.length ? pool : (G.Z.mons || []);
    const n0 = bt.foes.length; await doSpec(u, { n: K.guard.n || 'Koruma Bağı', call: [pick(t)], cnt: 2 }, K.guard.n || 'Koruma Bağı');
    for (const f of bt.foes.slice(n0)) { f.bguard = u; bossTune(f); } return true;
  }
  if (K.swallow && u.bT % 4 === 2 && !heroes.some(h => h.bswal)) {
    if (heroes.length >= 2) { const h = pick(heroes); h.bswal = { by: u, n: 3, need: Math.round(u.maxHp * .12), dealt: 0 }; h.st.stun = 9; h.alpha = .35; popup(h, 'YUTULDU!', '#9cf0c4', 22); setMsg(u.name + ': ' + (K.swallow.n || 'Yutma') + ' → ' + h.name + '. Bossa ağır vur, kurtar!', 3); shake(8); fxAt(h, 'black', 1.2); await wait(700); return true; }
    const h = heroes[0]; if (h) { await doSpec(u, { n: K.swallow.n || 'Yutma', pow: 1.8, tgt: 'one' }, K.swallow.n || 'Yutma'); return true; }
  }
  if (K.doom && u.bT % 4 === 3 && !heroes.some(h => h.bdoom)) {
    const h = pick(heroes); if (h) { h.bdoom = { src: u, n: 3, need: Math.round(h.maxHp * .1), dealt: 0 }; popup(h, '☠ MÜHÜRLENDİ', '#ff4a8a', 20); setMsg(u.name + ': ' + (K.doom.n || 'Lanet Mührü') + ' → ' + h.name + '. 3 tur içinde bossa ağır vur!', 3); fxAt(h, 'black', 1.1); await wait(600); return true; }
  }
  if (K.sig && !u.charging && u.bT % K.sig.every === 0 && !isBroken(u, K.sig.r)) {
    const sp = Object.assign({ n: K.sig.n, charge: 1 }, K.sig.spec); u.charging = sp; u.intent = { kind: 'charge', spec: sp };
    popup(u, '✦ ' + K.sig.n, '#ff9a3a', 19); setMsg(u.name + ' ' + K.sig.n + ' hazırlıyor! ' + BREGN[K.sig.r].charAt(0).toLocaleUpperCase('tr') + BREGN[K.sig.r].slice(1) + ' kırılırsa ya da bölünürse olmaz.', 3); fxAt(u, 'black', 1); await wait(500); return true;
  }
  return _mt.apply(this, arguments);
}; }
function swalFree(h, msg) { if (!h.bswal) return; h.bswal = null; delete h.st.stun; h.alpha = 1; if (h.alive) popup(h, msg || 'Kurtuldu', '#9cf0c4', 18); }

// ---- gelen hasar: koruma bağı, mühür ve yutma sayaçları, kan emme ----
{ const _di = dmgIn; dmgIn = function (t, d, src, raw) {
  d = _di.apply(this, arguments); if (!G.bt || d <= 0 || !t) return d;
  const K = bk(t);
  if (K && K.guard && G.bt.foes.some(f => f.alive && f.added && f.bguard === t)) { d = Math.max(1, Math.round(d * .5)); if (Math.random() < .35) popup(t, '🔗 korunuyor', '#8ac8ff', 13); }
  if (K && src && src.side === 'p') {
    if (src.bdoom && src.bdoom.src === t) { src.bdoom.dealt += d; if (src.bdoom.dealt >= src.bdoom.need) { src.bdoom = null; popup(src, 'Mühür kırıldı!', '#3ff0c8', 18); } }
    for (const h of G.bt.heroes) if (h.bswal && h.bswal.by === t) { h.bswal.dealt += d; if (h.bswal.dealt >= h.bswal.need) swalFree(h, 'Kurtarıldı!'); }
  }
  if (src && src.side === 'e' && t.side === 'p') { const S = bk(src); if (S && S.drain && !src.st.atkdn && !src.st.blind && src.alive) { const h = Math.round(d * .35); src.hp = Math.min(src.maxHp, src.hp + h); if (h > 0) popup(src, '🩸 +' + h, '#ff6a6a', 15); } }
  return d;
}; }
// ---- vuruş sonrası: ayna yansıtması, uyum için son element ----
{ const _ah = mechAfterHit; mechAfterHit = async function (u, t, r, el) {
  await _ah.apply(this, arguments);
  const K = bk(t); if (!K || !u || u.side !== 'p' || !r || !(r.d > 0)) return;
  t.blast = el || 'phys';
  if (K.mirror && u.alive && ((t.bmir === 'phys') === ((el || 'phys') === 'phys'))) { const rd = Math.max(1, Math.round(r.d * .4)); u.hp = Math.max(1, u.hp - rd); popup(u, '◈ -' + rd, '#ffe08a', 16); }
}; }
// ---- saldırı: savaş çığlığı ----
{ const _ch = calcHit; calcHit = function (a, t, spec, el) {
  const r = _ch.apply(this, arguments); if (r && !r.miss && r.d && a && a.brage && bk(a)) r.d = Math.round(r.d * (1 + .06 * a.brage)); return r;
}; }
// ---- bölge kırılması: imza yeteneği biter, öfke yığını düşer ----
{ const _ob = onBreak; onBreak = function (t, r) {
  _ob.apply(this, arguments); const K = bk(t); if (!K) return;
  if (K.rage) t.brage = Math.max(0, (t.brage || 0) - 3);
  if (K.sig && K.sig.r === r) { if (t.charging) { t.charging = null; t.intent = { kind: 'attack', spec: { pow: 1 } }; } t.st.stun = Math.max(t.st.stun || 0, 1); popup(t, K.sig.n + ' bitti!', '#3ff0c8', 20); setMsg(t.name + ': ' + BREGN[r] + ' kırıldı, ' + K.sig.n + ' artık yok!', 2.6); }
}; }
// ---- bölme: öfke yığını düşer ----
{ const _em = emit; emit = async function (trigger, ctx) { if (trigger === 'interrupt' && ctx && ctx.tgt && bk(ctx.tgt) && BKIT[ctx.tgt.type].rage) ctx.tgt.brage = Math.max(0, (ctx.tgt.brage || 0) - 3); return _em.apply(this, arguments); }; }
// ---- boss ölünce yutulanlar çıkar, mühürler kalkar ----
{ const _ku = killUnit; killUnit = async function (u) { const r = await _ku.apply(this, arguments); if (u && !u.alive && bk(u) && G.bt) for (const h of G.bt.heroes) { if (h.bswal && h.bswal.by === u) swalFree(h, 'Kurtuldu'); if (h.bdoom && h.bdoom.src === u) h.bdoom = null; } return r; }; }

// ---- boss savaşı dengesi: bölge bossu ve yanındaki özel yardımcılar ----
// Normal grup savaşları dengeli; boss savaşında ise boss turda 2-3 kez vurur ve bölgenin özel yardımcıları
// aynı seviyedeki sıradan düşmanın üç katı vurur. Yüksek seviyede boss canı da kahramanın hasarına göre fazla büyür.
const BOSS_TUNE = { atk: L => 1 - .4 * cl((L - 12) / 50, 0, 1), hp: L => 1 - .55 * cl((L - 12) / 50, 0, 1), minAtk: .5, minHp: .6 };
{ const _sb = startBattle; startBattle = function (e) { G._bf = !!(e && e.d && e.d.boss); try { return _sb.apply(this, arguments); } finally { G._bf = false; } }; }
function bossTune(f) {
  if (f._bt) return; f._bt = 1;
  if (f.boss) { f.atk = Math.round(f.atk * BOSS_TUNE.atk(f.lvl)); f.maxHp = f.hp = Math.round(f.maxHp * BOSS_TUNE.hp(f.lvl)); }
  else { f.atk = Math.round(f.atk * BOSS_TUNE.minAtk); f.maxHp = f.hp = Math.round(f.maxHp * BOSS_TUNE.minHp); }
}
{ const _mi2 = mechInit; mechInit = function (f) { _mi2.apply(this, arguments); if (G._bf && (f.boss || f.added)) bossTune(f); }; }
