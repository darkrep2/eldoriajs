// Dünya düzeltmeleri: yaratık suya girmez, seviye başına 4 puan, puan dağıtma, kalıcı savaş hızı
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(() => {
    const p = G.p, o = {};
    // su hücresi bul
    let wc = null; for (let j = 2; j < TH - 2 && !wc; j++) for (let i = 2; i < TW - 2; i++) if (G.W.blocked[i + j * TW] === 1 && G.W.blocked[i - 2 + j * TW] !== 1) { wc = [i, j]; break; }
    if (wc) { const k = Object.keys(EN).find(x => x === 'wolf') || G.Z.mons[0]; const e = makeMapEnemy(k, (wc[0] + .5) * TS, (wc[1] + .5) * TS, 1, false); o.spawn = cellBlocked(e.x, e.y);
      const e2 = makeMapEnemy(k, (wc[0] - 1.5) * TS, (wc[1] + .5) * TS, 1, false); for (let i = 0; i < 60; i++) stepTo(e2, (wc[0] + 3) * TS, (wc[1] + .5) * TS, 300, .05); o.walk = cellBlocked(e2.x, e2.y); } else { o.spawn = false; o.walk = false; }
    o.wc = !!wc;
    // seviye atlama: 5 puan
    p._pts5 = 1; const pts0 = p.pts, l0 = p.lvl; addXp(need(p.lvl) + 1); o.pts = p.pts - pts0; o.lv = p.lvl - l0;
    // tümünü dağıt
    p.pts = 7; const s0 = p.base.str; act('statall:str'); o.all = [p.pts, p.base.str - s0];
    o.gain = statGain(CLS[p.cls].primary);
    // hız
    G.speed = 1; act('spd'); o.spd = [G.speed, localStorage.getItem('eld_bspd')]; act('bspd:1');
    openSettings(); o.set = !!document.querySelector('#pSet [data-act="bspd:3"]'); closeAll(true);
    return o;
  });
  h.ok(R.wc, 'su_hucresi_var'); h.eq(R.spawn, false, 'yuva_suda_degil'); h.eq(R.walk, false, 'suya_girmez');
  h.eq([R.pts, R.lv], [4, 1], 'seviye_basina_4_puan');
  h.eq(R.all, [0, 7], 'tumunu_dagit'); h.ok(/Saldırı/.test(R.gain), 'puan_kazanci_metni');
  h.eq(R.spd, [2, '2'], 'savas_hizi_kalici'); h.ok(R.set, 'ayarlarda_hiz');
};
