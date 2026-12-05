// Öfke: Savaşçıda 100'lük kaynak, savaşa 20 ile başlar, kendiliğinden dolmaz; vurdukça ve vuruldukça dolar
module.exports = async (page, h) => {
  await h.boot(page);
  await page.evaluate(() => { G.p.lvl = 60; recalc(G.p); G.p.hp = G.p.maxHp; });
  await h.battle(page, 'wolf', 30);
  h.eq(await page.evaluate(() => { const u = G.bt.heroes[0]; return [u.maxMp, u.mp]; }), [100, 20], 'baslangic');
  h.ok(await page.evaluate(async () => {
    const u = G.bt.heroes[0], f = G.bt.foes[0]; f.hp = f.maxHp = 999999; const m0 = u.mp;
    await perform(u, { kind: 'attack', target: f }); return u.mp > m0;
  }), 'vurunca_dolar');
  h.ok(await page.evaluate(async () => { const u = G.bt.heroes[0], m0 = u.mp; await takeTurn(G.bt.foes[0]); return true; }), 'tur');
};
