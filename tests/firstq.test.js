// İlk görevin yaratığı (Gri Kurt) köyün yakınında ve bölgenin en düşük seviyesinde; hava durumu kayıtta kalır
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(() => {
    const W = G.W, first = W.hab.slice().sort((a, b) => Math.hypot(a.x - W.camp.x, a.y - W.camp.y) - Math.hypot(b.x - W.camp.x, b.y - W.camp.y))[0];
    const wolves = G.enemies.filter(e => e.type === 'wolf'); const near = Math.min(...wolves.map(e => Math.hypot(e.x - W.camp.x, e.y - W.camp.y)));
    G.wx = { k: 'storm', t: 300 }; saveGame(); const s = G.p.wxS;
    return [first.type, Math.min(...wolves.map(e => e.lvl)), Math.round(near), s && s.k, Math.min(...G.enemies.filter(e => !e.boss).map(e => e.lvl))];
  });
  h.eq(R[0], 'wolf', 'ilk_yasam_alani_kurt'); h.ok(R[1] <= 2, 'kurt_seviyesi_dusuk'); h.eq(R[4], 1, 'bolgede_sv1_yaratik'); h.eq(R[3], 'storm', 'hava_kayitta');
};
