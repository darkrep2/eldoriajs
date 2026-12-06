// Toplama düğümleri bölge seviyesine göre (1. bölgede yalnız 1. kademe); kervan pusucuları oyuncu seviyesinde ve tek tek
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(async () => {
    const o = {}; spawnNodes(); o.z0 = [...new Set(G.nodes.map(n => n.tier))];
    await enterZone(5); spawnNodes(); o.z5 = [...new Set(G.nodes.map(n => n.tier))].sort();
    await enterZone(0); const p = G.p; p.lvl = 1; G.car = null; G.carT = 0; for (let i = 0; i < 40 && !G.car; i++) carSpawn();
    if (G.car) { G.car.amb = [0]; G.car.dist = 1; carTick(.016); const A = G.enemies.filter(e => e.carAmb === G.car.id); o.car = [A.length, Math.max(...A.map(e => e.lvl)), A.every(e => e.solo && !e.elite)]; } else o.car = 'nocar';
    return o;
  });
  h.eq(R.z0, [1], 'ilk_bolge_kademe1'); h.ok(Array.isArray(R.car) && R.car[0] <= 2 && R.car[1] <= 2 && R.car[2], 'kervan_pusu_seviyesi ' + JSON.stringify(R.car)); h.ok(R.z5.every(t => t === 2 || t === 3) && R.z5.includes(2), 'bolge6_kademe2_3');
};
