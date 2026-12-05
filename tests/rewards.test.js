// Ödül ölçekleme: bulmaca, sandık sayısı, nadir boss seviyesi, ödül takası
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(() => {
    const p = G.p, o = {}; p.lvl = 9; recalc(p);
    let g = 0; for (let i = 0; i < 20; i++) g = Math.max(g, pzReward(5).gold); o.pz = g;
    o.chests = G.chests.length;
    p.lvl = 30; recalc(p); p.eq = {}; for (const s of SLOTS) { const it = genItem(30, 3, s, p.cls); if (it) { it.plus = 5; p.eq[s] = it; } } recalc(p);
    const t = tokenGear(p, 4); o.tok = itemScore(t) - itemScore(p.eq[t.slot]);
    G.rareMark = null; G.enemies = G.enemies.filter(e => !e.d.rare); p.lvl = 14; spawnRare(); const r = G.enemies.find(e => e.d.rare); o.rare = r ? r.lvl : null;
    return o;
  });
  h.ok(R.pz < 400, 'bulmaca_altini ' + R.pz);
  h.ok(R.chests <= 30, 'sandik_sayisi ' + R.chests);
  h.ok(R.tok > 0, 'odul_takasi_yukseltme ' + R.tok);
  h.ok(R.rare >= 14 && R.rare <= 16, 'nadir_boss_seviyesi ' + R.rare);
};
