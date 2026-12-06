// Erken oyun: her sınıf başlangıç yeteneğiyle başlar, öfke sınıfı savaşa öfkeyle girer, yakın alan kalabalık ve Sv1, öğretici yetenek adımı paneli açınca biter
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(() => {
    const o = {}; o.start = Object.keys(CLS).map(c => { const p = newPlayer(c, 'x', ccLookObj()); const empty = needStarter(p); return TREES[c].every((T, i) => { const q = newPlayer(c, 'x', ccLookObj()); const n = grantStarter(q, i); return empty && n && q.loadout[0] === n.id && treeOf(c, n.id) === T && talentSpent(q) <= talentPts(q); }); });
    G.testFast = false; G.p.tree = {}; G.p.loadout = []; return new Promise(r => setTimeout(() => { o.pick = !!document.querySelector('#pStarter .st-card'); document.querySelector('#pStarter [data-st="1"]').click(); setTimeout(() => { o.picked = treeOf(G.p.cls, G.p.loadout[0]) === TREES[G.p.cls][1]; G.testFast = true; r(o); }, 900); }, 1500));
  }).then(o => o);
  const R2 = await page.evaluate(() => { const o = {};
    const W = G.W, h0 = W.hab.slice().sort((a, b) => Math.hypot(a.x - W.camp.x, a.y - W.camp.y) - Math.hypot(b.x - W.camp.x, b.y - W.camp.y))[0];
    o.near = G.enemies.filter(e => e.type === h0.type && e.lvl === G.Z.lv[0] && Math.hypot(e.x - h0.x, e.y - h0.y) < h0.r * 1.6).length;
    const p = G.p; p.ob = { i: 6 }; openPanel('pTalents'); o.skillStep = p.ob.i === 7; closeAll(true);
    return o;
  });
  h.ok(R.start.every(Boolean), 'baslangic_yetenegi ' + JSON.stringify(R.start)); h.ok(R.pick && R.picked, 'agac_secimi'); h.ok(R2.near >= 8, 'yakin_alan_kalabalik ' + R2.near); h.ok(R2.skillStep, 'ogretici_yetenek_adimi');
};
