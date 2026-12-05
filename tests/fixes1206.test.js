// Düzeltmeler: sohbette HTML kalıntısı yok, zanaatkârın görevi görünür, Kapı Bekçisi yalnızca Sonsuz Kule ve Sv 40+ bölgelerde
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(async () => {
    const o = {}; const n = G.npcs.find(x => x.role === 'quest');
    o.html = !/[<>]/.test(talkZone(n));
    const c = G.npcs.find(x => x.role === 'craft'); const q = (c.quests || [])[0];
    if (q) { G.p.qdone = G.p.qdone.filter(x => x !== q); delete G.p.q[q]; QS[q].min = 1; QS[q].pre = 0; }
    openNpc(c); o.craftWin = $('pNpc').classList.contains('open') && !!document.querySelector('#npcBody [data-act="msopen"]'); closeAll(true);
    o.rift0 = G.npcs.some(x => x.role === 'rift');
    const zi = ZONES.findIndex(Z => Z.lv[0] >= 40); o.riftLate = ZONES[zi].npcs.some(x => x.role === 'rift');
    o.onlyTower = !riftHTML().includes('Zindana Gir') && riftHTML().includes('Sonsuz Kule');
    o.mm = lvlCol(1) === '#9a9a9a' || G.p.lvl < 7;
    return o;
  });
  h.ok(R.html, 'sohbette_html_yok'); h.ok(R.craftWin, 'zanaatkar_gorevi'); h.eq([R.rift0, R.riftLate, R.onlyTower], [false, true, true], 'sonsuz_kule_bekcisi');
};
