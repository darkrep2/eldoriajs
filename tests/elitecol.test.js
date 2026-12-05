// Elit yaratık adı seviyeye göre renklenir: tecrübe vermeyecek kadar düşükse gri
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(() => {
    const p = G.p; p.lvl = 20; const cols = []; const _l = label; label = (c, t, x, y, col) => { if (/Elit/.test(t)) cols.push(col); };
    const k = G.Z.mons[0]; const lo = makeMapEnemy(k, p.x + 40, p.y, 8, true), ok = makeMapEnemy(k, p.x + 80, p.y, 20, true);
    lo.elite = ok.elite = true; lo.aff = ok.aff = null; const c = document.createElement('canvas').getContext('2d');
    try { drawEnemyMap(c, lo, true); drawEnemyMap(c, ok, true); } finally { label = _l; }
    return [cols, xpFor(EN[k], 8, true, 20)];
  });
  h.eq(R[0], ['#9a9a9a', '#ffe14a'], 'elit_renk'); h.ok(R[1] <= 1, 'gri_elit_tecrube_vermez');
};
