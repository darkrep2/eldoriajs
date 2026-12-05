// Zindan güncellemesi: kapı penceresi, adlı boss + mekanik, bekçi, kahramanlık, set parçası, rekor, Zindanlar sekmesi
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(async () => {
    const p = G.p, o = {}; await enterZone(3); p.lvl = 24; recalc(p); dgEnsure();
    const E = G.events.filter(e => e.k === 'dgent').sort((a, b) => b.tier - a.tier)[0];
    useEvent(E); o.gate = $('pDgGate').classList.contains('open') && !!document.querySelector('[data-act="dggo:n"]'); o.heroLocked = !document.querySelector('[data-act="dggo:h"]');
    act('dggo:n'); o.inDg = !!DG;
    const bm = DG.mons.find(m => m.boss); o.boss = [EN[bm.type].n.includes(','), (EN[bm.type].mech || []).length >= 1];
    o.mini = DG.mons.some(m => m.mini) === (E.tier >= 1);
    const b0 = p.bag.length; DG.t0 = performance.now() - 61000; dgBossDown(DG); o.set = p.bag.slice(b0).some(it => it.dset >= 100); o.best = (p.dgBest || {})[E.id] > 60000;
    dgClose(); o.heroOpen = dgHeroOK(E) && !dgHeroLock(E);
    p.dgCd = {}; G.dgMode = 'h'; dgEnter(E); o.hero = !!DG && DG.E.hero === 1 && DG.mons.filter(m => !m.boss).every(m => m.list.every(x => x.elite || x.type.startsWith('dgm_')));
    const b1 = p.bag.length; dgBossDown(DG); o.heroSet = p.bag.slice(b1).filter(it => it.dset >= 100).length; o.lock = dgHeroLock(E) > 0; dgClose();
    G.qTab = 'dg'; openPanel('pQuest'); renderQuest(); o.book = document.querySelectorAll('#questBody .sealrow').length >= 2; closeAll(true); G.qTab = 'q';
    o.setName = dsetOf(dgSetId(E)).n.includes('Mirası');
    return o;
  });
  h.ok(R.gate, 'kapi_penceresi'); h.ok(R.heroLocked, 'kahramanlik_kilitli'); h.ok(R.inDg, 'zindana_giris');
  h.eq(R.boss, [true, true], 'adli_boss_mekanik'); h.ok(R.mini, 'bekci'); h.ok(R.set, 'set_parcasi'); h.ok(R.best, 'rekor');
  h.ok(R.heroOpen, 'kahramanlik_acildi'); h.ok(R.hero, 'kahramanlik_elit'); h.eq(R.heroSet, 2, 'kahramanlik_iki_parca'); h.ok(R.lock, 'gunluk_kilit');
  h.ok(R.book, 'zindanlar_sekmesi'); h.ok(R.setName, 'set_adi');
};
