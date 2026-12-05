/* ================= MEKANİK SÖZLÜĞÜ =================
   Yetenekler veri tarifidir: { trig, if, do }
     trig : pasiflerin tetikleyicisi ('hit','crit','kill','hurt','block','turnStart','turnEnd','battleStart','statusApplied','statusEnd')
     if   : koşul listesi, hepsi doğruysa tarif çalışır
     do   : etki listesi, sırayla çalışır (her etkinin kendi 'if'i ve 'to' hedefi olabilir)
   Sözlüğe sığmayan imza yetenekler { t:'custom', fn:'ad' } ile MECH_FN içindeki kısa koda başvurur. */

/* ---- Sayaç kutusu: yara, hüküm, borç, ruh, parça, lanet… hepsi burada ---- */
const REGIONS = ['head', 'arm', 'leg', 'torso'];
const REGN = { head: 'Baş', arm: 'Kol', leg: 'Bacak', torso: 'Gövde' };
const regionsOf = u => (u.regions || (u.side === 'e' ? REGIONS : []));
function cnt(u, key, region) {
  const c = u.cnt && u.cnt[key];
  if (!c) return 0;
  if (region) return c[region] || 0;
  let s = 0; for (const k in c) s += c[k]; return s;
}
function cntSet(u, key, n, region) {
  u.cnt = u.cnt || {}; const c = u.cnt[key] = u.cnt[key] || {};
  c[region || '_'] = Math.max(0, n);
}
function cntAdd(u, key, n, region) { cntSet(u, key, cnt(u, key, region || '_') + n, region); }

/* ---- Tetik kaydı (savaş boyunca) ---- */
const MT = { list: [], depth: 0, MAXD: 4 };
function on(trigger, owner, recipe) { MT.list.push({ trigger, owner, recipe }); }
function off(owner) { MT.list = MT.list.filter(x => x.owner !== owner); }
// kimin olayı: vurma/öldürme saldıranın, hasar/blok hedefin, tur olayları birimin kendisinin
const TRIG_OWNER = { break: 'src', hit: 'src', crit: 'src', kill: 'src', hurt: 'tgt', block: 'tgt', turnStart: 'src', turnEnd: 'src', statusApplied: 'tgt', statusEnd: 'tgt' };
async function emit(trigger, ctx) {
  if (!G.bt || MT.depth >= MT.MAXD) return;
  MT.depth++;
  try {
    for (const x of MT.list.slice()) {
      if (x.trigger !== trigger) continue;
      const side = TRIG_OWNER[trigger];
      if (side && !x.recipe.any && ctx[side] !== x.owner) continue;
      const tgt = side === 'tgt' ? ctx.src : ctx.tgt;
      await runRecipe(x.owner, x.recipe, tgt ? [tgt] : [], ctx);
    }
  } finally { MT.depth--; }
}

// kırılan bölgenin kalıcı etkisi: bacak → sırası geriye kayar, baş → yeteneği iptal olur (kol: calcHit içinde)
function onBreak(t, r) {
  const bt = G.bt; if (!bt) return;
  if (r === 'leg') { const i = bt.order.indexOf(t); if (i >= 0) { bt.order.splice(i, 1); bt.order.push(t); } }
  if (r === 'head' && t.intent && t.intent.kind !== 'attack') { t.intent = { kind: 'attack', spec: { pow: 1 } }; t.charging = null; }
}
/* ---- Koşullar ---- */
const isBroken = (u, r) => cnt(u, 'wound', r) >= 3;
function mtest(cond, u, t, ctx) {
  const T = cond.on === 'self' ? u : t;
  if (!T) return false;
  if (cond.has === 'status') return !!(T.st && T.st[cond.k]);
  if (cond.cnt) { const v = cnt(T, cond.cnt, cond.region); return v >= (cond.gte ?? 1) && (cond.lte == null || v <= cond.lte); }
  if (cond.broken) {
    const rs = regionsOf(T);
    if (cond.broken === 'any') return rs.some(r => isBroken(T, r));
    if (cond.broken === 'all') return rs.length > 0 && rs.every(r => isBroken(T, r));
    return isBroken(T, cond.broken);
  }
  if (cond.hp) { const k = T.hp / T.maxHp; return cond.hp === 'lt' ? k < cond.v : k > cond.v; }
  if (cond.intent) return !!(T.intent && T.intent.kind === cond.intent);
  if (cond.row) return (T.row || 'front') === cond.row;
  if (cond.not) return !mtest(cond.not, u, t, ctx);
  return true;
}
const testAll = (L, u, t, ctx) => !L || L.every(c => mtest(c, u, t, ctx));

/* ---- Etkiler ---- */
const MECH_FN = {};
function pickRegion(T, how, ctx) {
  const rs = regionsOf(T); if (!rs.length) return null;
  if (how === 'hit') return (ctx && ctx.region) || pick(rs);
  if (how === 'most' || how === 'least') {
    const open = rs.filter(r => !isBroken(T, r)), L = open.length ? open : rs;
    return L.slice().sort((a, b) => how === 'most' ? cnt(T, 'wound', b) - cnt(T, 'wound', a) : cnt(T, 'wound', a) - cnt(T, 'wound', b))[0];
  }
  return how || null;
}
function targetsFor(u, e, base) {
  const bt = G.bt, foes = (u.side === 'p' ? bt.foes : bt.heroes).filter(f => f.alive);
  if (e.to === 'self') return [u];
  if (e.to === 'allFoes') return foes;
  if (e.to === 'randFoe') return foes.length ? [pick(foes)] : [];
  return base.filter(t => t && t.alive);
}
async function runEffect(u, e, base, ctx, skill) {
  const bt = G.bt; if (!bt) return;
  const ts = targetsFor(u, e, base);
  switch (e.t) {
    case 'dmg':
      for (const t of ts) {
        if (!t.alive || !u.alive) continue;
        const label = ctx.labeled ? null : (skill && skill.n) || null; ctx.labeled = 1;
        await doSpec(u, { pow: e.pow, el: e.el || 'phys', hits: e.hits || 1, tgt: 'one', region: e.region, fx: skill && skill.fx }, label, t);
      }
      break;
    case 'status': for (const t of ts) applySt(t, { st: [[e.k, e.ch ?? 1, e.dur]] }, u); break;
    case 'cleanse': for (const t of ts) if (t.st) delete t.st[e.k]; break;
    case 'cnt':
      for (const t of ts) {
        const r = e.region ? pickRegion(t, e.region, ctx) : null, was = r && isBroken(t, r);
        cntAdd(t, e.key, e.n, r || undefined);
        const brk = r && e.key === 'wound' && !was && isBroken(t, r);
        if (r && e.key === 'wound' && e.n > 0) woundFx(t, r, brk);
        if (brk) { onBreak(t, r); await emit('break', { src: u, tgt: t, region: r }); }
      }
      break;
    case 'heal': await healUnit(e.to === 'self' || !ts.length ? u : ts[0], (e.pow || .1) * u.maxHp); break;
    case 'shield': for (const t of ts) t.st.shield = Math.max(t.st.shield || 0, e.dur || 2); break;
    case 'rage': u.mp = Math.max(0, Math.min(u.maxMp, u.mp + e.n)); break;
    case 'delay': bt.delayed = bt.delayed || []; bt.delayed.push({ at: bt.round + (e.turns || 1), u, ts, do: e.do, skill }); break;
    case 'push': for (const t of ts) t.row = e.dir; break;
    case 'shove': for (const t of ts) { const i = bt.order.indexOf(t); if (i >= 0) { bt.order.splice(i, 1); bt.order.splice(Math.min(bt.order.length, i + (e.turns || 1)), 0, t); } } break;
    case 'jump':
      for (const t of ts) {
        const foes = (u.side === 'p' ? bt.foes : bt.heroes).filter(f => f.alive && f !== t);
        if (foes.length) await runList(u, e.do, [foes[0]], ctx, skill);
      }
      break;
    case 'custom': if (MECH_FN[e.fn]) await MECH_FN[e.fn]({ u, ts, ctx, e, skill }); break;
  }
}
async function runList(u, L, base, ctx, skill) {
  for (const e of L || []) {
    if (!G.bt || !u.alive) return;
    const t0 = base.find(t => t && t.alive) || null;
    if (e.if && !testAll(e.if, u, t0, ctx)) continue;
    await runEffect(u, e, base, ctx, skill);
  }
}
async function runRecipe(u, skill, targets, ctx) {
  ctx = ctx || {};
  const t0 = (targets || []).find(t => t && t.alive) || null;
  if (!testAll(skill.if, u, t0, ctx)) return false;
  await runList(u, skill.do, targets || [], ctx, skill);
  return true;
}
// gecikmiş etkiler, sahibinin turu başında
async function runDelayed(u) {
  const bt = G.bt; if (!bt || !bt.delayed) return;
  const due = bt.delayed.filter(d => d.u === u && d.at <= bt.round);
  bt.delayed = bt.delayed.filter(d => !due.includes(d));
  for (const d of due) await runList(u, d.do, d.ts, {}, d.skill);
}

/* ---- Açıklama üretici: oyuncunun okuduğu metin tarifin kendisinden ---- */
const TRIGN = { hit: 'Vurduğunda', crit: 'Kritik vurduğunda', kill: 'Bir düşman öldürdüğünde', hurt: 'Hasar aldığında', block: 'Blok yaptığında', turnStart: 'Turunun başında', turnEnd: 'Turunun sonunda', battleStart: 'Savaş başında', break: 'Bir bölge kırıldığında', statusApplied: 'Bir etki aldığında', statusEnd: 'Bir etki bittiğinde' };
const CNTN = { wound: 'yara', doom: 'hüküm', debt: 'borç', soul: 'ruh', shard: 'parça', curse: 'lanet', echo: 'yankı' };
const REGW = { hit: 'vurulan bölgeye', most: 'en çok yaralı bölgeye', least: 'en az yaralı bölgeye' };
const REGW2 = { hit: 'vurulan bölgesine', most: 'en çok yaralı bölgesine', least: 'en az yaralı bölgesine' };
const pct = v => '%' + Math.round(v * 100);
// Türkçe iyelik eki: %15'i, %20'si, %10'u, %40'ı …
function posSfx(n) { n = Math.abs(Math.round(n)); if (n === 0) return 'ı'; if (n % 100 === 0) return 'ü'; const d = n % 10;
  if (d) return { 1: 'i', 2: 'si', 3: 'ü', 4: 'ü', 5: 'i', 6: 'sı', 7: 'si', 8: 'i', 9: 'u' }[d];
  return { 10: 'u', 20: 'si', 30: 'u', 40: 'ı', 50: 'si', 60: 'ı', 70: 'i', 80: 'i', 90: 'ı' }[n % 100]; }
const pctPos = v => pct(v) + '\'' + posSfx(Math.round(v * 100));
function condText(c) {
  const who = c.on === 'self' ? 'Sende' : 'Hedefte';
  if (c.has === 'status') return who + ' ' + (ST[c.k] ? ST[c.k].n : c.k) + ' varsa';
  if (c.cnt) return who + ' en az ' + (c.gte ?? 1) + ' ' + (CNTN[c.cnt] || c.cnt) + (c.region ? ' (' + (REGN[c.region] || c.region) + ')' : '') + ' varsa';
  if (c.broken) return c.broken === 'all' ? 'Hedefin bütün bölgeleri kırıksa' : c.broken === 'any' ? 'Hedefin kırık bir bölgesi varsa' : 'Hedefin ' + (REGN[c.broken] || c.broken) + ' bölgesi kırıksa';
  if (c.hp) return (c.on === 'self' ? 'Canın' : 'Hedefin canı') + ' ' + pct(c.v) + (c.hp === 'lt' ? ' altındaysa' : ' üstündeyse');
  if (c.intent) return 'Hedef ' + ({ attack: 'saldırmaya', skill: 'yetenek kullanmaya', guard: 'savunmaya', heal: 'iyileşmeye', charge: 'güç toplamaya', summon: 'çağırmaya' }[c.intent] || c.intent) + ' hazırlanıyorsa';
  if (c.row) return 'Hedef ' + (c.row === 'back' ? 'arka' : 'ön') + ' sıradaysa';
  if (c.not) { const x = condText(c.not); return /hazırlanıyorsa$/.test(x) ? x.replace(/hazırlanıyorsa$/, 'hazırlanmıyorsa') : /varsa$/.test(x) ? x.replace(/varsa$/, 'yoksa') : x + ' değilse'; }
  return '';
}
const TOW = { self: 'kendine', allFoes: 'tüm düşmanlara', randFoe: 'rastgele bir düşmana' };
function effectText(e) {
  const to = e.to ? TOW[e.to] + ' ' : '';
  let s;
  switch (e.t) {
    case 'dmg': s = to + '×' + e.pow + ' ' + ((EL[e.el] && e.el !== 'phys') ? EL[e.el].n.toLowerCase() + ' ' : '') + 'hasar' + (e.hits > 1 ? ' (' + e.hits + ' vuruş)' : ''); break;
    case 'status': s = to + (e.ch == null || e.ch >= 1 ? '' : pct(e.ch) + ' şansla ') + (ST[e.k] ? ST[e.k].n : e.k) + (e.dur ? ' (' + e.dur + ' tur)' : ''); break;
    case 'cleanse': s = (ST[e.k] ? ST[e.k].n : e.k) + ' etkisini kaldırır'; break;
    case 'cnt': s = (e.region ? (e.to === 'allFoes' ? 'her düşmanın ' + (REGW2[e.region] || REGN[e.region] + ' bölgesine') : (REGW[e.region] || (REGN[e.region] + ' bölgesine'))) + ' ' : to) + (e.n > 0 ? e.n + ' ' : (-e.n) + ' ') + (CNTN[e.key] || e.key) + (e.n > 0 ? '' : ' siler'); break;
    case 'heal': s = 'canının ' + pctPos(e.pow || .1) + ' kadar iyileşir'; break;
    case 'shield': s = to + (e.dur || 2) + ' tur kalkan'; break;
    case 'rage': s = (e.n > 0 ? '+' : '') + e.n + ' Öfke'; break;
    case 'delay': s = (e.turns || 1) + ' tur sonra: ' + (e.do || []).map(effectText).join(', '); break;
    case 'push': s = 'hedefi ' + (e.dir === 'back' ? 'arka' : 'ön') + ' sıraya iter'; break;
    case 'shove': s = 'hedefin sırasını ' + (e.turns || 1) + ' geri iter'; break;
    case 'jump': s = 'yandaki düşmana sıçrar: ' + (e.do || []).map(effectText).join(', '); break;
    case 'custom': s = MECH_TXT[e.fn] ? MECH_TXT[e.fn](e) : (e.d || ''); break;
    default: s = '';
  }
  if (e.txt) return e.txt;
  const lc = x => x.charAt(0).toLocaleLowerCase('tr') + x.slice(1);
  return (e.if ? lc(e.if.map(condText).join(' ve ')) + ': ' : '') + s;
}
function describeSkill(sk) {
  const parts = [];
  const low = s => s.charAt(0).toLocaleLowerCase('tr') + s.slice(1);
  if (sk.trig) parts.push(TRIGN[sk.trig] || sk.trig);
  if (sk.if) parts.push(sk.if.map((c, i) => parts.length || i ? low(condText(c)) : condText(c)).join(' ve '));
  if (sk.tgt === 'all') parts.push(parts.length ? 'tüm düşmanlara' : 'Tüm düşmanlara');
  const body = (sk.do || []).map(effectText).filter(Boolean).join('; ');
  const head = parts.join(', ');
  const s = (head ? head + ': ' : '') + body;
  return s.charAt(0).toLocaleUpperCase('tr') + s.slice(1) + '.';
}

/* ---- Savaşçı: Yara Haritacısı imza ve özel etkileri ---- */
// e.pow: yara başına hasar (×0.3; seviye ve seçeneklerle büyür) · e.keep: yaraları silme
MECH_FN.yarayiDes = async ({ u, ts, e }) => {
  const per = e.pow || .3;
  for (const t of ts) {
    if (!t.alive) continue; let n = 0;
    for (const r of regionsOf(t)) if (!isBroken(t, r)) { n += cnt(t, 'wound', r); if (!e.keep) cntSet(t, 'wound', 0, r); }
    if (n) await doSpec(u, { pow: per * n, el: 'phys', tgt: 'one' }, null, t); else popup(t, 'Açık yara yok', '#8e98c4', 15);
  }
};
MECH_FN.yaraAktar = async ({ u, ctx }) => {
  const dead = ctx.tgt, bt = G.bt; if (!dead || !bt) return;
  const next = (u.side === 'p' ? bt.foes : bt.heroes).find(f => f.alive); if (!next) return;
  let moved = 0;
  for (const r of regionsOf(dead)) { const k = Math.floor(Math.min(3, cnt(dead, 'wound', r)) / 2); if (k && regionsOf(next).includes(r)) { cntAdd(next, 'wound', k, r); moved += k; } }
  if (moved) popup(next, '+' + moved + ' yara', '#3ff0c8', 16);
};
// e.need: hükmün inmesi için gereken kırık bölge (yoksa hepsi) · e.boss: bosslara can oranı · e.pow: hüküm inmezse vuruş
const brokenN = t => regionsOf(t).filter(r => isBroken(t, r)).length;
const dortNeed = (t, e) => Math.min(e.need || 4, regionsOf(t).length || 4);
MECH_FN.dortKose = async ({ u, ts, e }) => {
  for (const t of ts) {
    if (!t.alive) continue;
    if (regionsOf(t).length && brokenN(t) >= dortNeed(t, e)) {
      const d = t.boss || t.wb ? Math.round(t.maxHp * (e.boss || .25)) : t.hp;
      popup(t, 'HÜKÜM!', '#ff4a8a', 30); shake(10); await dealRaw(t, Math.max(1, d), '#ff4a8a');
    } else if (e.pow) await doSpec(u, { pow: e.pow, el: 'phys', tgt: 'one' }, null, t);
  }
};
// özel etkilerin açıklaması parametrelerinden üretilir
const MECH_TXT = {
  yarayiDes: e => 'açık bölgelerdeki her yara için ×' + (e.pow || .3) + ' hasar vurur' + (e.keep ? ', yaralar yerinde kalır' : ' ve o yaraları siler; kırık bölgeler kalır'),
  dortKose: e => ((e.need || 4) >= 4 ? 'dört bölgesi de' : (e.need) + ' bölgesi') + ' kırık hedefi anında öldürür (bosslarda canlarının %' + Math.round((e.boss || .25) * 100) + ' oranında hasar)' + (e.pow ? '; aksi halde ×' + e.pow + ' hasar' : ''),
};
MECH_FN.yaraMuhru = async ({ u, ctx }) => {
  const t = ctx.tgt; if (!t || !t.alive) return;
  const k = regionsOf(t).filter(r => isBroken(t, r)).length; if (!k) return;
  await dealRaw(t, Math.max(1, Math.round((ctx.dmg || 0) * .15 * k)), '#ff4a8a');
};
MECH_FN.anatomi = async ({ ctx }) => { const t = ctx.tgt; if (t) { t.vuln = (t.vuln || 0) + .12; popup(t, 'Zayıf nokta', '#ffb14a', 15); } };
