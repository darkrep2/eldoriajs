// Oyun sonu: haftalık lanet, kule mührü, haftalık sandık, mühür dükkânı, baskın sırası ve ödülü
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(async () => {
    const p = G.p, o = {}; p.lvl = 60; recalc(p); p.mats['Kule Mührü'] = 0;
    const html = riftHTML(); o.panel = html.includes('Haftanın Laneti') && html.includes('Baskın');
    const W = twW(); W.best = 12; const g0 = p.gold; act('twclaim:10'); o.claim = [p.gold > g0, !!W.cl[10]]; act('twclaim:10'); o.once = Object.keys(W.cl).length === 1;
    p.mats['Kule Mührü'] = 100; const m = 100; const b0 = p.bag.length; act('twbuy:set'); o.buy = [p.mats['Kule Mührü'] === m - 30, p.bag.length === b0 + 1 && p.bag[p.bag.length - 1].dset >= 200];
    // baskın: sıra kilidi, galibiyet ödülü
    p.raidW = null; raidStart(1); o.lock = !G.raid;
    const b1 = p.bag.length; raidWin(0); o.raid = [!!raidW().k.r1, p.bag.length === b1 + 1 && p.bag[p.bag.length - 1].dset === 300];
    o.setName = dsetOf(300).n;
    return o;
  });
  h.ok(R.panel, 'kule_paneli'); h.eq(R.claim, [true, true], 'haftalik_sandik'); h.ok(R.once, 'sandik_bir_kez'); h.eq(R.buy, [true, true], 'muhur_dukkani');
  h.ok(R.lock, 'baskin_sirasi'); h.eq(R.raid, [true, true], 'baskin_odulu'); h.ok(/Mirası/.test(R.setName), 'baskin_seti');
};
