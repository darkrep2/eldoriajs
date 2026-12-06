// Denge kuralları: bölge aralıkları, seviye farkı, kalabalık ve takım ölçeklemesi, görev altını
module.exports = async (page, h) => {
  await h.boot(page);
  h.eq(await page.evaluate(() => [ZONES[0].lv, ZONES[1].lv, ZONES[ZONES.length - 1].lv]), [[1, 10], [5, 14], [91, 100]], 'bolge_araliklari');
  // seviye farkı: 3 seviye yukarıdaki düşmana daha az, 3 seviye aşağıdakine daha çok vurulur
  h.ok(await page.evaluate(() => {
    const p = G.p; p.lvl = 20; recalc(p); const u = mkHeroUnit(p); let lo = 0, hi = 0;
    for (let i = 0; i < 60; i++) { const a = newFoe('wolf', 23, false, true), b = newFoe('wolf', 17, false, true); a.def = b.def = 50; lo += calcHit(u, a, { pow: 1 }, 'phys').d || 0; hi += calcHit(u, b, { pow: 1 }, 'phys').d || 0; }
    return hi > lo * 1.2;
  }), 'seviye_farki');
  // düşük seviyeli düşmanlar daha az tecrübe verir
  h.ok(await page.evaluate(() => xpFor(EN.wolf, 5, false, 10) < xpFor(EN.wolf, 10, false, 10) && xpFor(EN.wolf, 12, false, 10) > xpFor(EN.wolf, 10, false, 10)), 'tecrube_farki');
  // WoW gibi: gri düşman tecrübe vermez, elit iki kat, yüksek seviye en fazla +%20, aynı seviyede ~26 düşman (Sv 1)
  h.eq(await page.evaluate(() => [xpFor(EN.wolf, 10, false, 20), Math.abs(xpFor(EN.wolf, 20, true, 20) - 2 * xpFor(EN.wolf, 20, false, 20)) <= 1, xpFor(EN.wolf, 30, false, 20) === Math.round(xpFor(EN.wolf, 20, false, 20) * 1.2) || Math.abs(xpFor(EN.wolf, 30, false, 20) - xpFor(EN.wolf, 20, false, 20) * 1.2) < 2, (k => k >= 22 && k <= 30)(Math.round(need(1) / xpFor(EN.wolf, 1, false, 1)))]), [0, true, true, true], 'wow_tecrube');
  // dinlenmiş tecrübe öldürme tecrübesini iki katına çıkarır, havuzdan düşer
  h.eq(await page.evaluate(() => { const p = G.p; p.rested = 50; const b = restedBonus(80); return [b, p.rested]; }), [50, 0], 'dinlenmis');
  // görev altını: ekranda yazan ile verilen aynı formül
  h.ok(await page.evaluate(() => { const q = Object.values(QS).find(q => q.z === 0 && q.gf); return qReward(q).includes(fmtN(qGold(q)) + ' altın'); }), 'gorev_altini');
  h.ok(await page.evaluate(() => PACK[2][0] < 1 && PACK[3][0] < PACK[2][0] && PARTY.hp > 0), 'kalabalik_ve_takim');
};
