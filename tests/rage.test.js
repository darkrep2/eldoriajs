// Öfke: Savaşçıda 100'lük kalıcı kaynak. Savaşa elindeki Öfkeyle girer, vurdukça ve vuruldukça dolar,
// savaştan sonra kalır, savaş dışında birkaç saniye sonra azalır, ölünce sıfırlanır.
module.exports = async (page, h) => {
  await h.boot(page);
  await page.evaluate(() => { G.p.lvl = 60; recalc(G.p); G.p.hp = G.p.maxHp; G.p.rage = 35; });
  await h.battle(page, 'wolf', 30);
  h.eq(await page.evaluate(() => { const u = G.bt.heroes.find(x => x.isP); return [u.maxMp, u.mp]; }), [100, 35], 'elindeki_ofkeyle_girer');
  h.ok(await page.evaluate(async () => {
    const u = G.bt.heroes.find(x => x.isP), f = G.bt.foes[0]; f.hp = f.maxHp = 999999; const m0 = u.mp;
    await perform(u, { kind: 'attack', target: f }); return u.mp > m0;
  }), 'vurunca_dolar');

  // savaş bitince Öfke kahramanda kalır
  h.eq(await page.evaluate(async () => { const u = G.bt.heroes.find(x => x.isP); u.mp = 70; await finish('flee'); return G.p.rage; }), 70, 'savastan_sonra_kalir');

  // savaş dışında: kısa bekleme süresi içinde azalmaz, sonra azalır, sıfırın altına inmez
  h.eq(await page.evaluate(() => { G.rageIdle = 0; updMap(1); return Math.round(G.p.rage); }), 70, 'bekleme_suresinde_sabit');
  h.ok(await page.evaluate(() => { for (let i = 0; i < 10; i++) updMap(1); return G.p.rage < 70 && G.p.rage > 0; }), 'sonra_azalir');
  h.eq(await page.evaluate(() => { for (let i = 0; i < 100; i++) updMap(1); return G.p.rage; }), 0, 'sifirda_durur');

  // haritadaki çubuk Öfkeyi gösterir ve kızıl, bölmesiz stildedir
  h.eq(await page.evaluate(() => { G.p.rage = 50; updHUD(); const b = $('mpf').parentNode; return [b.classList.contains('rage'), $('mpt').textContent.includes('50 / 100')]; }), [true, true], 'harita_cubugu');

  // ölünce sıfırlanır
  await h.battle(page, 'wolf', 30);
  h.eq(await page.evaluate(async () => { const u = G.bt.heroes.find(x => x.isP); u.mp = 80; await killUnit(u); const a = u.mp; await finish('lose'); return [a, G.p.rage]; }), [0, 0], 'olunce_sifir');
};
