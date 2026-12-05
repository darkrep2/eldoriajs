// Aşama 6: Terazi Mührü, Mühür Defteri, bölge tamamlama ödülü, ustalık
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(() => {
    const p = G.p, o = {}; p.puz = {}; p.pzZone = {};
    o.inOrder = PZORDER.includes('scale');
    // terazi: doğru taşları koyunca çözülür
    const z = { id: 'tst_scale', type: 'scale', d: 2, x: p.x, y: p.y }; openPuzzle(z); const S = G.pz; o.render = !!document.querySelector('.pzstone');
    // doğru alt kümeyi bul
    const n = S.w.length; let pickM = -1; for (let m = 1; m < (1 << n); m++) { let s = 0; for (let i = 0; i < n; i++) if (m >> i & 1) s += S.w[i]; if (s === S.target) { pickM = m; break; } }
    for (let i = 0; i < n; i++) if (pickM >> i & 1) pzAct('c:' + i); o.won = !!p.puz.tst_scale; closeAll(true);
    // defter
    G.qTab = 'seal'; openPanel('pQuest'); renderQuest(); o.book = document.querySelectorAll('#questBody .sealrow').length === (G.W.puz || []).length && !!document.querySelector('.qtabs'); closeAll(true); G.qTab = 'q';
    // bölge ödülü: hepsini çözülmüş say, sonuncuyu çöz
    const L = G.W.puz; L.slice(0, -1).forEach(q => p.puz[q.id] = 1); const g0 = p.gold, b0 = p.bag.length; G.pz = { pz: L[L.length - 1], type: L[L.length - 1].type, d: 1, moves: 0 }; openPanel('pPuz'); pzWin(); closeAll(true);
    o.zone = [!!p.pzZone[G.zi], p.bag.length > b0];
    o.mast = pzMast() && pzMast()[1];
    return o;
  });
  h.ok(R.inOrder, 'terazi_sirada'); h.ok(R.render, 'terazi_cizilir'); h.ok(R.won, 'terazi_cozulur');
  h.ok(R.book, 'muhur_defteri'); h.eq(R.zone, [true, true], 'bolge_muhafiz_odulu'); h.ok(R.mast, 'ustalik');
};
