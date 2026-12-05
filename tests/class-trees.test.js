// Savaşçı dışındaki dokuz sınıfın 90 ağacı: yapı, motorda karşılığı olmayan etki/koşul/tetik, bozuk metin
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(() => {
    const CLSX = ['bloodknight', 'ranger', 'rogue', 'lancer', 'monk', 'mage', 'cleric', 'druid', 'shaman'];
    const BASE = ['dmg', 'status', 'heal', 'shield', 'rage', 'cnt', 'custom', 'cleanse', 'delay', 'jump', 'push', 'shove'];
    const TO = ['self', 'allFoes', 'randFoe', 'allies', 'lowAlly', 'dead', 'one'];
    const TGT = [undefined, 'self', 'all', 'ally', 'allies', 'dead'];
    const bad = [], ids = new Set(), out = { trees: {}, bad };
    const chkE = (e, where) => {
      if (!e || typeof e !== 'object') return bad.push(where + ' boş etki');
      if (!BASE.includes(e.t) && !MECH_EFF[e.t]) bad.push(where + ' bilinmeyen etki ' + e.t);
      if (e.t === 'status' && !ST[e.k]) bad.push(where + ' bilinmeyen durum ' + e.k);
      if (e.t === 'custom' && e.fn === 'flag' && !FLAGTXT[e.k]) bad.push(where + ' bilinmeyen bayrak ' + e.k);
      if (e.t === 'custom' && e.fn !== 'flag' && !MECH_FN[e.fn]) bad.push(where + ' bilinmeyen işlev ' + e.fn);
      if (e.el && !EL[e.el]) bad.push(where + ' bilinmeyen element ' + e.el);
      if (e.to && !TO.includes(e.to)) bad.push(where + ' bilinmeyen hedef ' + e.to);
      if (e.t === 'totem' && !TOTN[e.kind]) bad.push(where + ' bilinmeyen totem ' + e.kind);
      (e.do || []).forEach(x => chkE(x, where));
    };
    for (const c of CLSX) {
      const T = TREES[c] || []; out.trees[c] = T.length;
      for (const t of T) {
        if (t.nodes.length !== 18) bad.push(c + '/' + t.id + ' düğüm ' + t.nodes.length);
        if (t.nodes.filter(n => n.kind === 'a').length !== 8) bad.push(c + '/' + t.id + ' aktif sayısı');
        for (const n of t.nodes) {
          if (ids.has(n.id)) bad.push('tekrar eden kimlik ' + n.id); ids.add(n.id);
          if (n.kind === 'a' && !TGT.includes(n.tgt)) bad.push(n.id + ' tgt ' + n.tgt);
          if (n.kind === 'p' && !TRIGN[n.trig]) bad.push(n.id + ' tetik ' + n.trig);
          (n.do || []).forEach(e => chkE(e, n.id));
          if (n.trip) n.trip.forEach(tier => tier.forEach(b => (b.add || []).forEach(e => chkE(e, n.id + '/dal'))));
          // metinler: her seviye ve her dal birleşimi
          const texts = [];
          if (n.kind === 'a') for (const lv of [1, 5]) for (const pk of [[0, 0, 0], [1, 1, 1], [0, 1, 0], [1, 0, 1]]) texts.push(describeSkill(nodeSkill(n, lv, pk)));
          else texts.push(describeSkill(n));
          if (n.trip) n.trip.forEach(tier => tier.forEach(b => texts.push(modText(b, n))));
          for (const s of texts) if (/undefined|NaN|\[object|null/.test(s) || !s.trim()) { bad.push(n.id + ' metin: ' + s.slice(0, 90)); break; }
        }
      }
    }
    return out;
  });
  h.eq(R.trees, { bloodknight: 10, ranger: 10, rogue: 10, lancer: 10, monk: 10, mage: 10, cleric: 10, druid: 10, shaman: 10 }, 'agac_sayisi');
  h.eq(R.bad.slice(0, 40), [], 'gecersiz_dugum');

  // kaynak: Mana sınıflarında 'rage' etkisi havuzun yüzdesi, bedel havuzla ölçeklenir
  const M = await page.evaluate(async () => {
    const p = G.p; p.cls = 'mage'; p.lvl = 20; recalc(p); p.tree = {}; p.loadout = [];
    const s = playerSkill(p, findNode('mage', 'bu_top'));
    return { cost: s.cost, maxMp: p.maxMp, res: CLS.mage.res };
  });
  h.ok(M.cost > 0 && M.cost < M.maxMp * .3, 'mana_bedeli ' + M.cost + '/' + M.maxMp);
};
