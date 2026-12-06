// Meslekler II: tecrübe çarpanı, tarif dereceleri ve dükkânı, kilit ustası teklifleri, mantar toplama süresi
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(async () => {
    const p = G.p, o = {}; p.gold = 999999; p.lvl = 20; recalc(p);
    const P = profGet('forage'); P.lv = 1; P.xp = 0; profXp('forage', 2); o.xp = P.xp;
    // Mitik tarif → Mitik eşya
    p.lvl = 70; p.bag = []; grantRecipe(4, 'ring', 3, 'test'); profGet('jewel').lv = 50; for (const m in msMats(MSR.g4_ring)) p.mats[m] = 99; msMake(MSR.g4_ring); p.lvl = 20; o.myth = p.bag[p.bag.length - 1].rar;
    o.rank = [rcpRank(p, 4, 'ring'), grantRecipe(4, 'ring', 1)];
    // tarif dükkânı sekmesi
    G.msSel = 'smith'; openPanel('pProf'); G.msTab = 'rcp'; msRender(); o.shop = document.querySelectorAll('#profBody [data-act^="rcpbuy:"]').length;
    const b = document.querySelector('#profBody [data-act^="rcpbuy:"]'); const k = b.dataset.act.split(':'); act(b.dataset.act); o.bought = rcpRank(p, +k[1], k[2]); closeAll(true);
    // kilit ustası: hazine haritası 3 sandık işaretler, altın maymuncuk ödülü yükseltir
    p.chSeen = {}; p.opened = []; act('lkbuy:map'); o.map = Object.keys(p.chSeen).length;
    const c = G.chests.find(x => !p.opened.includes(x.id)); const t0 = chTier(c); act('lkbuy:gold'); o.gp = p.goldPick; c._gp = 1; o.tier = [t0, chTier(c)]; c._gp = 0;
    // mantar: anında değil, kısa bir sürede toplanır
    const ev = { k: 'mush', mk: 'mush_red', x: p.x, y: p.y, t: 999 }; G.events.push(ev); const m0 = p.mats['Benekli Mantar'] || 0;
    useEvent(ev); o.mush0 = (p.mats['Benekli Mantar'] || 0) - m0; await new Promise(r => setTimeout(r, 1400)); o.mush1 = (p.mats['Benekli Mantar'] || 0) - m0;
    return o;
  });
  h.eq(R.xp, 5, 'meslek_xp_carpani');
  h.eq(R.myth, 5, 'mitik_tarif'); h.eq(R.rank, [3, false], 'tarif_derecesi');
  h.ok(R.shop >= 9, 'tarif_dukkani'); h.eq(R.bought, 1, 'tarif_satin_al');
  h.ok(R.map >= 1 && R.map <= 3, 'hazine_haritasi'); h.eq(R.gp, 1, 'altin_maymuncuk'); h.ok(R.tier[1] === Math.min(4, R.tier[0] + 1), 'altin_maymuncuk_kademe');
  h.eq(R.mush0, 0, 'mantar_aninda_degil'); h.ok(R.mush1 >= 1, 'mantar_toplandi');
};
