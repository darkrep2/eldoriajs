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

  // puan_hesabi: seviye başına 5
  h.eq(await page.evaluate(() => [1, 10, 100].map(l => talentPts({ lvl: l, tree: {} }) - START_TP)), [0, 45, 495], 'puan_hesabi');

  // maliyet: aktif kademe 1 = 4/seviye, aktif kademe 2 = 5/seviye, imza pasif = 25
  h.eq(await page.evaluate(() => { const n = TREES.warrior.find(t => t.id === 'tt').nodes; return [nodeCost(n[0]), nodeCost(n[4]), nodeCost(n[5]), nodeCost(n[1])]; }), [4, 5, 25, 5], 'maliyet');

  // kilitli_dugum_ogrenilmez: 2. kademe ağaca 15 puan ister; seviye yükseltmek de sayılır
  h.eq(await page.evaluate(() => {
    const p = G.p; p.lvl = 30; p.tree = {};
    learnNode(p, 'tt1');                                                // 4
    const a = learnNode(p, 'tt2');                                      // kilitli
    learnNode(p, 'tt1'); learnNode(p, 'tt1');                           // 12
    const a2 = learnNode(p, 'tt2');                                     // hâlâ kilitli
    learnNode(p, 'tt1b');                                               // 17
    const b = learnNode(p, 'tt2');
    return [a, a2, b, nodeLv(p, 'tt1'), nodeLv(p, 'tt2'), TIER_GATE.slice(2)];
  }), [false, false, true, 3, 1, [15, 50, 110, 180]], 'kilitli_dugum_ogrenilmez');

  // seviye_siniri: aktif 5'te durur, pasif bir kez alınır
  h.eq(await page.evaluate(() => {
    const p = G.p; learnNode(p, 'tt1'); learnNode(p, 'tt1'); const six = learnNode(p, 'tt1');
    return [nodeLv(p, 'tt1'), six, learnNode(p, 'tt1b'), canLearn(p, findNode('warrior', 'tt1')).why];
  }), [5, false, false, 'En üst seviyede'], 'seviye_siniri');

  // seviye_gucu: her seviye hasarı %15 artırır, bekleme süresini değiştirmez
  h.eq(await page.evaluate(() => { const n = findNode('warrior', 'tt1'); return [nodeSkill(n, 1).pow, nodeSkill(n, 5).pow, nodeSkill(n, 1).cd === nodeSkill(n, 5).cd]; }), [1, 1.6, true], 'seviye_gucu');

  // dallar: basamak seviye yetmeden seçilmez, seçilince tarife işler, aynı seçeneğe tekrar basınca kalkar
  h.eq(await page.evaluate(() => {
    const p = G.p, n = findNode('warrior', 'tt2');
    n.trip = [[{ n: 'A', pow: .5 }, { n: 'B', cost: -3 }], [{ n: 'C', add: [{ t: 'status', k: 'bleed', dur: 2 }] }, { n: 'D', hits: 2 }], [{ n: 'E', tgt: 'all' }, { n: 'F', cd: -1 }]];
    const early = setTrip(p, 'tt2', 1, 0);                              // tt2 Sv 1: 2. basamak kapalı
    const ok = setTrip(p, 'tt2', 0, 0);
    const s1 = playerSkill(p, n);
    setTrip(p, 'tt2', 0, 0); const s2 = playerSkill(p, n);              // kaldır
    return [early, ok, s1.pow, s2.pow, modText(n.trip[1][0]), modText(n.trip[0][1])];
  }), [false, true, 1.5, 1, 'Kanama (2 tur)', 'Öfke bedeli -3'], 'dallar');

  // yuva_siniri
  h.eq(await page.evaluate(() => {
    const p = G.p; p.loadout = [];
    for (let i = 0; i < 8; i++) setSlot(p, i, 'tt1');
    return [setSlot(p, 8, 'tt2'), p.loadout.length <= 8];
  }), [false, true], 'yuva_siniri');

  // heroSkills yuvadaki aktifleri döndürür; pasif yuvaya konamaz
  h.eq(await page.evaluate(() => { const p = G.p; p.loadout = ['tt1', 'tt2']; return [heroSkills(p).map(s => s.id), setSlot(p, 2, 'tt1b')]; }), [['tt1', 'tt2'], false], 'heroSkills');

  // sifirlama_yuvalari_temizler: dallar da silinir
  h.eq(await page.evaluate(() => {
    const p = G.p, sp = treeSpent(p, 'tt'); p.gold = 100000; const g0 = p.gold; setTrip(p, 'tt1', 0, 1);
    const ok = resetTree(p, 'tt');
    return [ok, p.loadout.filter(Boolean).length, Object.keys(p.tree).length, g0 - p.gold === 50 + sp * 6, !p.trip.tt1];
  }), [true, 0, 0, true, true], 'sifirlama_yuvalari_temizler');

  // eski_kayit_acilir: eski sürüm ağaç sıfırlanır, bütün puan geri gelir
  h.eq(await page.evaluate(() => {
    const o = serialize(newPlayer('warrior', 'Eski', ccLookObj()));
    Object.assign(o, { lvl: 12, tree: { w_nester: 1, w_okuma: 1 }, loadout: ['w_nester'] }); delete o.talv;
    const p = restorePlayer(o);
    const o2 = serialize(p); o2.tree = { w_nester: 3 }; const p2 = restorePlayer(o2);
    return [Object.keys(p.tree).length, p.loadout.length, talentPts(p) - START_TP, p.talv, nodeLv(p2, 'w_nester')];
  }), [1, 1, 55, 2, 3], 'eski_kayit_acilir'); // sıfırlanan ağaca başlangıç yeteneği verilir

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
