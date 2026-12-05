// Güçlendirme: "Animasyonu atla" açıkken sonuç anında gelir
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(() => {
    const p = G.p, o = {}; p.gold = 1e6; p.mats['Güçlendirme Taşı'] = 99; const it = p.eq.weapon || p.bag[0]; it.enh = 0; G.enhSel = it.id;
    o.box = enhStageHTML(p).includes('enhskiptog');
    act('enhskiptog'); o.on = ENHSKIP;
    const s0 = p.mats['Güçlendirme Taşı']; act('enh2:' + it.id); o.instant = [p.mats['Güçlendirme Taşı'] < s0, ENHA === null];
    act('enhskiptog'); return o;
  });
  h.ok(R.box, 'atla_kutusu'); h.eq(R.on, true, 'atla_acik'); h.eq(R.instant, [true, true], 'aninda_sonuc');
};
