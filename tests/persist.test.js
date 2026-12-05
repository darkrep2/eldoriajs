// Bölge durumu kayda yazılır: oyundan çıkıp girince ölen yaratıklar ölü, tükenen düğüm tükenmiş kalır
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(async () => {
    const p = G.p, o = {}; G.testFast = false;
    const reg = () => G.enemies.filter(e => !e.boss && !(e.d && (e.d.fb || e.d.rare || e.d.wb)) && !e.night && !e.inv).length;
    const victims = G.enemies.filter(e => !e.boss && !e.d.fb && !e.d.rare).slice(0, 5);
    for (const m of victims) { m.dead = true; G.enemies = G.enemies.filter(x => x !== m); G.resp.push({ type: m.type, x: m.hx, y: m.hy, lvl: m.lvl, t: 600 }); }
    for (const n of G.nodes) n.cd = 0; G.nodes[0].cd = 500; G.nodes[1].cd = 500;
    o.before = reg(); saveGame();
    // oyundan çıkış: bellekteki bölge durumu yok
    await enterZone(1); for (const k in ZSTATE) delete ZSTATE[k]; await enterZone(0);
    o.after = reg(); o.node = G.nodes.filter(x => x.cd > 300).length === 2; o.resp = G.resp.length >= 5;
    G.testFast = true; return o;
  });
  h.eq(R.after, R.before, 'yaratiklar_korunur');
  h.ok(R.node, 'dugum_tukenmis_kalir'); h.ok(R.resp, 'yeniden_dogma_sayaclari');
};
