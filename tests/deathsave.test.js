// Dirilme Hastalığı kayıttan geri yüklenince sürer
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(() => {
    const p = G.p; p.deathT = (p.play || 0) + 120; p.deathCount = 2; recalc(p); const a0 = p.atk;
    const o = JSON.parse(JSON.stringify(serialize(p))); const q = restorePlayer(o); G.p = q; recalc(q);
    return [q.deathT === p.deathT, q.deathCount, q.atk === a0];
  });
  h.eq(R, [true, 2, true], 'olum_hastaligi_kalici');
};
