// Oyun açılır, Savaşçı yaratılır, savaş başlar ve sıra oyuncuya gelir
module.exports = async (page, h) => {
  await h.boot(page);
  h.eq(await page.evaluate(() => G.p.cls), 'warrior', 'sınıf');
  await h.battle(page, 'wolf', 2);
  h.eq(await page.evaluate(() => !!(G.bt.pending && G.bt.pending.u.isP)), true, 'sıra oyuncuda');
};
