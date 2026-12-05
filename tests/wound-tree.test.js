// Yara Haritacısı ağacı: içerik kuralları ve mekanikler
module.exports = async (page, h) => {
  await h.boot(page);
  // ağaç_yapisi: 8 aktif, 10 pasif, benzersiz adlar, tam ağaç 345 puan (aktifler 5 seviye), her açıklama dolu, her aktifte 3 basamak × 2 dal
  h.eq(await page.evaluate(() => {
    const T = TREES.warrior.find(t => t.id === 'wound'), N = T.nodes;
    const names = new Set(N.map(n => n.n)), ids = new Set(N.map(n => n.id));
    const cost = N.reduce((s, n) => s + nodeCost(n) * nodeMax(n), 0), tripOk = N.filter(n => n.kind === 'a').every(n => n.trip && n.trip.length === 3 && n.trip.every(T => T.length === 2 && T.every(m => m.n && modText(m).length > 3)));
    const descOk = N.every(n => describeSkill(n).length > 12 && (n.do || []).every(e => e.t !== 'dmg' || describeSkill(n).includes('×' + e.pow)));
    const posOk = new Set(N.map(n => n.pos.join(','))).size === N.length;
    return [N.filter(n => n.kind === 'a').length, N.filter(n => n.kind === 'p').length, names.size === N.length, ids.size === N.length, cost, descOk, posOk, !!T.combo, tripOk];
  }), [8, 10, true, true, 345, true, true, true, true], 'agac_yapisi');

  await page.evaluate(() => { const p = G.p; p.lvl = 100; p.tree = {}; for (const n of TREES.warrior.find(t => t.id === 'wound').nodes) p.tree[n.id] = 1; });
  await h.battle(page, 'wolf', 5);
  const sk = id => `findNode('warrior','${id}')`;

  // uc_yara_kirar: aynı hedefe 3 Neşter Darbesi bir bölgeyi kırar
  h.eq(await page.evaluate(async () => {
    const hero = G.bt.heroes[0], f = G.bt.foes[0]; f.hp = f.maxHp = 999999; f.cnt = {}; off(hero);
    const n = findNode('warrior', 'w_nester');
    for (let i = 0; i < 3; i++) await runRecipe(hero, n, [f]);
    return regionsOf(f).filter(r => isBroken(f, r)).length;
  }), 1, 'uc_yara_kirar');

  // kemik_haritasi_sicrar: kırık bölge varsa 2 yara başka bir açık bölgeye gider
  h.eq(await page.evaluate(async () => {
    const hero = G.bt.heroes[0], f = G.bt.foes[0]; f.cnt = {}; cntSet(f, 'wound', 3, 'head');
    await runRecipe(hero, findNode('warrior', 'w_kemik'), [f]);
    const other = regionsOf(f).filter(r => r !== 'head').map(r => cnt(f, 'wound', r));
    return [cnt(f, 'wound', 'head'), Math.max(...other)];
  }), [3, 2], 'kemik_haritasi_sicrar');

  // infaz_dort_kirik: dört bölge kırıksa Dört Köşe Hükmü öldürür; değilse öldürmez
  h.eq(await page.evaluate(async () => {
    const hero = G.bt.heroes[0], [f] = G.bt.foes; f.cnt = {};
    await runRecipe(hero, findNode('warrior', 'w_dortkose'), [f]);
    const alive1 = f.alive;
    for (const r of regionsOf(f)) cntSet(f, 'wound', 3, r);
    await runRecipe(hero, findNode('warrior', 'w_dortkose'), [f]);
    return [alive1, f.alive];
  }), [true, false], 'infaz_dort_kirik');
};
