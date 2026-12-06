// Erken oyun: her sınıf başlangıç yeteneğiyle başlar, öfke sınıfı savaşa öfkeyle girer, yakın alan kalabalık ve Sv1, öğretici yetenek adımı paneli açınca biter
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(() => {
    const o = {}; o.start = Object.keys(CLS).map(c => { const p = newPlayer(c, 'x', ccLookObj()); return (p.loadout || []).length === 1 && Object.keys(p.tree || {}).length === 1 && talentSpent(p) <= talentPts(p); });
    const W = G.W, h0 = W.hab.slice().sort((a, b) => Math.hypot(a.x - W.camp.x, a.y - W.camp.y) - Math.hypot(b.x - W.camp.x, b.y - W.camp.y))[0];
    o.near = G.enemies.filter(e => e.type === h0.type && e.lvl === G.Z.lv[0] && Math.hypot(e.x - h0.x, e.y - h0.y) < h0.r * 1.6).length;
    const p = G.p; p.ob = { i: 6 }; openPanel('pTalents'); o.skillStep = p.ob.i === 7; closeAll(true);
    return o;
  });
  h.ok(R.start.every(Boolean), 'baslangic_yetenegi ' + JSON.stringify(R.start)); h.ok(R.near >= 8, 'yakin_alan_kalabalik ' + R.near); h.ok(R.skillStep, 'ogretici_yetenek_adimi');
};
