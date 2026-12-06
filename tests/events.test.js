// Etkinlikler: mevsim tespiti, haftalık görev ilerleme/ödül, şenlik dükkânı, hafta sonu tecrübesi, sekme
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(() => {
    const p = G.p, o = {}; p.lvl = 20; recalc(p);
    o.season = [festNow(new Date(2026, 11, 6)).k, festNow(new Date(2027, 3, 1)).k, festNow(new Date(2027, 6, 1)).k, festNow(new Date(2027, 9, 1)).k];
    o.ends = festEnds(new Date(2026, 11, 6)).getMonth() === 2;
    o.weekend = [isWeekend(new Date(2026, 11, 6)), isWeekend(new Date(2026, 11, 7))];
    p.wk = null; const W = wkEnsure(); o.wk3 = W.list.length === 3;
    const d = W.list[0]; dailyAdd(d.k, d.n); o.done = !!d.done; const g0 = p.gold; o.claim = wkClaim(0) && p.gold > g0; o.once = !wkClaim(0);
    W.list.forEach(x => { x.done = 1; }); const kr = p.mats['Yıldız Kristali'] || 0, b0 = p.bag.length; wkClaim(1); wkClaim(2); o.all = (p.mats['Yıldız Kristali'] || 0) === kr + 3 && p.bag.length === b0 + 1;
    p.mats['Şenlik Jetonu'] = 100; const b1 = p.bag.length; act('fbuy:uniq'); o.uniq = p.bag.length === b1 + 1 && p.mats['Şenlik Jetonu'] === 60 && p.bag[p.bag.length - 1].rar === 4; act('fbuy:uniq'); o.uniqOnce = p.mats['Şenlik Jetonu'] === 60;
    G.qTab = 'ev'; openPanel('pQuest'); renderQuest(); const b = $('questBody').innerHTML; o.tab = b.includes('Haftalık Görevler') && b.includes('jeton') && b.includes('Etkinlikler');
    return o;
  });
  h.eq(R.season, ['kis', 'bahar', 'yaz', 'hasat'], 'mevsimler'); h.ok(R.ends, 'kis_mart_biter'); h.eq(R.weekend, [true, false], 'hafta_sonu');
  for (const k of ['wk3', 'done', 'claim', 'once', 'all', 'uniq', 'uniqOnce', 'tab']) h.ok(R[k], 'etkinlik_' + k);
};
