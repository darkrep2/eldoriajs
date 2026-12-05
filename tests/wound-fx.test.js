// Bölge yarası geri bildirimi: vurulan bölgede yazı ve parıltı, kırılınca ne olduğunu söyleyen yazı; bölge kutucukları çizilir
module.exports = async (page, h) => {
  await h.boot(page);
  await page.evaluate(() => { G.p.lvl = 20; recalc(G.p); G.p.hp = G.p.maxHp; });
  await h.battle(page, 'wolf', 3);
  const r = await page.evaluate(async () => {
    const u = G.bt.heroes.find(x => x.isP), f = G.bt.foes[0]; f.hp = f.maxHp = 999999; G.texts = [];
    await runRecipe(u, { do: [{ t: 'cnt', key: 'wound', n: 1, region: 'arm' }] }, [f], {});
    const one = G.texts.map(t => t.s), fx = !!(f.rfx && f.rfx.arm != null);
    G.texts = [];
    await runRecipe(u, { do: [{ t: 'cnt', key: 'wound', n: 2, region: 'arm' }] }, [f], {});
    return [one, fx, G.texts.map(t => t.s), isBroken(f, 'arm')];
  });
  h.ok(r[0].some(s => s.startsWith('Kol') && s.includes('●○○')), 'ilk_yara_yazisi ' + r[0]);
  h.ok(r[1], 'bolge_parilti');
  h.ok(r[2].includes('Kol kırıldı!') && r[2].some(s => s.includes('hasarı')), 'kirilma_yazisi ' + r[2]);
  h.ok(r[3], 'kirik');
  // bölge kutucukları çizilir, ad yukarı kayar
  h.ok(await page.evaluate(() => { const c = document.createElement('canvas').getContext('2d'), f = G.bt.foes[0]; drawFoeMarks(c, f, 400, 300); return foeLift(f) > 0 && typeof drawBodyDoll === 'undefined'; }), 'kutucuklar');
};
