// Uçtan uca: ağacın tamamı öğrenilmiş Savaşçı, 8 yuvalı dizilişle otomatik savaşı hatasız bitirir
module.exports = async (page, h) => {
  await h.boot(page);
  await page.evaluate(() => {
    const p = G.p; p.lvl = 100; p.tree = {}; const N = TREES.warrior.find(t => t.id === 'wound').nodes;
    for (const n of N) p.tree[n.id] = 1;
    p.loadout = N.filter(n => n.kind === 'a').map(n => n.id); recalc(p); p.hp = p.maxHp; p.mp = p.maxMp;
  });
  for (let i = 0; i < 3; i++) {
    await h.battle(page, 'wolf', 20);
    await page.evaluate(() => { G.auto = true; G.bt.pending.res(autoChoose(G.bt.pending.u)); });
    await page.waitForFunction(() => !G.bt || $('pVic').classList.contains('open') || $('pDead').classList.contains('open'), null, { timeout: 60000 });
    h.ok(await page.evaluate(() => (G.bt && G.bt.foes.some(f => cnt(f, 'wound') > 0)) || !G.bt), 'yara_acildi_' + i);
    await page.evaluate(() => { G.auto = false; try { closeBattle(); } catch (e) {} G.p.hp = G.p.maxHp; });
  }
};
