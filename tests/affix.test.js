// Eşya özellikleri: Destansı küçük özellik, Mitik iki etki, tekrar etmeyen seçim, bölge setleri
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(() => {
    const p = G.p, o = {}; p.uqRecent = [];
    const ep = genItem(30, 3, 'chest', p.cls); o.epic = [!!ep.uq, ep.minor];
    const my = genItem(70, 5, 'ring', p.cls); o.myth = [!!my.uq, !!my.uq2, my.uq !== my.uq2];
    const L = []; for (let i = 0; i < 12; i++) L.push(genItem(40, 4, 'helm', p.cls).uq); o.distinct = new Set(L).size;
    o.tip = itemTipHTML(my).includes('mitik');
    o.count = LEGK.length;
    // bölge seti: 2 parça giyince bonus
    p.eq = {}; recalc(p); const a0 = p.atk, hp0 = p.maxHp;
    const a = genItem(p.lvl, 2, 'helm', p.cls), b = genItem(p.lvl, 2, 'boots', p.cls); makeDset(a, 0); makeDset(b, 0); p.eq.helm = a; p.eq.boots = b; recalc(p);
    const n1 = p.atk; p.eq = { helm: a }; recalc(p); o.set = n1 > p.atk; o.setTip = itemTipHTML(a).includes('Seti');
    p.eq = {}; recalc(p);
    // yeni etki savaşta: dikenler
    return o;
  });
  h.eq(R.epic, [true, 1], 'destansi_ozellik'); h.eq(R.myth, [true, true, true], 'mitik_iki_etki');
  h.ok(R.distinct >= 9, 'cesitli_etkiler'); h.ok(R.tip, 'ipucu_mitik'); h.eq(R.count, 24, 'etki_sayisi');
  h.ok(R.set, 'bolge_seti_bonusu'); h.ok(R.setTip, 'set_ipucu');
};
