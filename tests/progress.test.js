// Bölge ilerleyişi: gri eşik, görev tecrübesi azalması, bir sonraki bölgeye yollayan görev, yaşam alanları
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(async () => {
    const p = G.p, o = {}; p.lvl = 20; recalc(p);
    o.col = [lvlCol(16), lvlCol(17), lvlCol(20)]; const D = EN.wolf; o.xp = [xpFor(D, 16, false, 20), xpFor(D, 17, false, 20) > 0, xpFor(D, 20, false, 20) > xpFor(D, 17, false, 20)];
    const q = QS.q0_go; o.go = !!q && q.goZ === 1;
    o.qmul = [qXpMul({ lv: 20 }), qXpMul({ lv: 10 })];
    o.reac = Object.values(QS).some(x => x.ev === 'reac');
    // yaşam alanları: en zayıf tür köye en yakın bölgede
    const W = G.W, hab = W.hab, d = h => Math.hypot(h.x - W.camp.x, h.y - W.camp.y), str = t => (EN[t].hp || 1) * (EN[t].atk || 1);
    const near = hab.slice().sort((a, b) => d(a) - d(b)), weakest = Object.values(QS).filter(q => q.z === G.zi && q.kind === 'kill' && q.en).sort((a, b) => (a.min || 1) - (b.min || 1))[0].en[0]; o.hab = near[0].type === weakest;
    // görevi al, bölgeye gir: kendiliğinden tamamlanır
    p.lvl = 10; recalc(p); p.q.q0_go = { n: 0 }; const x0 = p.xp, l0 = p.lvl; await enterZone(1); o.done = [!p.q.q0_go, p.qdone.includes('q0_go'), p.xp > x0 || p.lvl > l0];
    return o;
  });
  h.eq(R.col[0], '#9a9a9a', 'gri_16_20'); h.eq(R.col[1], '#6fdc6f', 'yesil_17_20');
  h.eq(R.xp[0], 0, 'gri_tp_yok'); h.ok(R.xp[1] && R.xp[2], 'tp_kademeli');
  h.ok(R.go, 'yeni_ufuklar_gorevi'); h.eq(R.qmul, [1, .15], 'gorev_tp_azalir');
  h.ok(!R.reac, 'element_tepkimesi_kalkti'); h.ok(R.hab, 'zayif_tur_koye_yakin');
  h.eq(R.done, [true, true, true], 'bolgeye_girince_tamamlanir');
};
