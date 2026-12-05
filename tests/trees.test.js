// Ağaçlar, puanlar, kademe kilitleri, sıfırlama ve yuvalar
module.exports = async (page, h) => {
  await h.boot(page);
  // test ağacı: her kademeden bir düğüm + imza
  await page.evaluate(() => {
    TREES.warrior.push({ id: 'tt', n: 'Deneme Ağacı', rule: '', nodes: [
      { id: 'tt1', n: 'Bir', kind: 'a', tier: 1, pos: [0, 0], do: [{ t: 'dmg', pow: 1 }] },
      { id: 'tt1b', n: 'Bir B', kind: 'p', tier: 1, pos: [1, 0], trig: 'hit', do: [{ t: 'rage', n: 1 }] },
      { id: 'tt1c', n: 'Bir C', kind: 'p', tier: 1, pos: [2, 0], trig: 'hit', do: [{ t: 'rage', n: 1 }] },
      { id: 'tt1d', n: 'Bir D', kind: 'p', tier: 1, pos: [3, 0], trig: 'hit', do: [{ t: 'rage', n: 1 }] },
      { id: 'tt2', n: 'İki', kind: 'a', tier: 2, pos: [0, 1], do: [{ t: 'dmg', pow: 1 }] },
      { id: 'tt5', n: 'İmza', kind: 'p', tier: 5, pos: [0, 4], trig: 'kill', do: [{ t: 'rage', n: 5 }] },
    ] });
  });

  // puan_hesabi
  h.eq(await page.evaluate(() => [1, 10, 100].map(l => talentPts({ lvl: l, tree: {} }))), [0, 9, 99], 'puan_hesabi');

  // maliyet
  h.eq(await page.evaluate(() => { const n = TREES.warrior.find(t => t.id === 'tt').nodes; return [nodeCost(n[0]), nodeCost(n[4]), nodeCost(n[5])]; }), [2, 3, 8], 'maliyet');

  // kilitli_dugum_ogrenilmez: 2. kademe ağaca 4 puan ister (ilk kademeden iki düğüm yeter, hepsi zorunlu değil)
  h.eq(await page.evaluate(() => {
    const p = G.p; p.lvl = 30; p.tree = {};
    learnNode(p, 'tt1');                                                // 2 puan
    const before = talentPts(p) - talentSpent(p);
    const a = learnNode(p, 'tt2');                                      // kilitli
    const mid = talentPts(p) - talentSpent(p);
    learnNode(p, 'tt1b');                                               // 4 puan
    const b = learnNode(p, 'tt2');
    return [a, before === mid, b, !!p.tree.tt2, TIER_GATE.slice(2)];
  }), [false, true, true, true, [4, 12, 24, 40]], 'kilitli_dugum_ogrenilmez');

  // yuva_siniri
  h.eq(await page.evaluate(() => {
    const p = G.p; p.loadout = [];
    for (let i = 0; i < 8; i++) setSlot(p, i, 'tt1');
    return [setSlot(p, 8, 'tt2'), p.loadout.length <= 8];
  }), [false, true], 'yuva_siniri');

  // heroSkills yuvadaki aktifleri döndürür; pasif yuvaya konamaz
  h.eq(await page.evaluate(() => { const p = G.p; p.loadout = ['tt1', 'tt2']; return [heroSkills(p).map(s => s.id), setSlot(p, 2, 'tt1b')]; }), [['tt1', 'tt2'], false], 'heroSkills');

  // sifirlama_yuvalari_temizler
  h.eq(await page.evaluate(() => {
    const p = G.p, sp = treeSpent(p, 'tt'); p.gold = 100000; const g0 = p.gold;
    const ok = resetTree(p, 'tt');
    return [ok, p.loadout.filter(Boolean).length, Object.keys(p.tree).length, g0 - p.gold === 50 + sp * 30];
  }), [true, 0, 0, true], 'sifirlama_yuvalari_temizler');

  // eski_kayit_acilir
  h.eq(await page.evaluate(() => {
    const o = serialize(newPlayer('warrior', 'Eski', ccLookObj()));
    Object.assign(o, { lvl: 12, tal: { x: 3 }, sk: { w1: 1 }, load: ['w1'], ps: { a: 1 } });
    delete o.tree; delete o.loadout;
    const p = restorePlayer(o);
    return [Object.keys(p.tree).length, p.loadout.length, talentPts(p)];
  }), [0, 0, 11], 'eski_kayit_acilir');

  // pasifler savaşta kayıt olur: tt1b öğrenilince vuruşta Öfke artar
  await page.evaluate(() => { const p = G.p; p.tree = { tt1: 1, tt1b: 1 }; p.loadout = ['tt1']; });
  await h.battle(page, 'wolf', 2);
  h.ok(await page.evaluate(async () => {
    const hero = G.bt.heroes[0], f = G.bt.foes[0]; f.hp = f.maxHp = 99999; hero.mp = 0;
    await perform(hero, { kind: 'attack', target: f });
    return hero.mp >= 1;
  }), 'pasif_tetik');

  // seviye_atlama_ekrani: zafer ekranı yetenek puanını söyler, hata vermez
  h.ok(await page.evaluate(() => { showVictory({ xp: 10, gold: 5, drops: [], pots: [], lv0: 4, lv: 5, seen: [], mats: [] }); return $('pVic').textContent.includes('yetenek puanı'); }), 'seviye_atlama_ekrani');
};
