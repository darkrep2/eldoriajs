// Hedef kartı: tür, sıra, değerler, yaralar (kırık bölgenin etkisiyle), güçlendirme/zayıflatma ayrımı ve kalan tur, can izi
module.exports = async (page, h) => {
  await h.boot(page);
  await page.evaluate(() => { const p = G.p; p.lvl = 20; recalc(p); p.hp = p.maxHp; });
  await h.battle(page, 'wolf', 5);
  const r = await page.evaluate(async () => {
    const f = G.bt.foes[0]; G.bt.hover = f; cntSet(f, 'wound', 3, 'arm'); f.st = { bleed: 3, atkup: 2 }; updBattleUI();
    const I = $('btInfo'), t = I.textContent, first = I.querySelector('.fi-hp');
    f.hp = Math.round(f.maxHp / 2); updBattleUI();
    return [!I.hidden, t.includes('Hayvan'), t.includes('ön sıra'), t.includes('Saldırı') && t.includes('Savunma') && t.includes('Hız'), t.includes('Kol kırık') && t.includes('hasarı %30 düştü'),
      !!I.querySelector('.fi-st.bad') && I.querySelector('.fi-st.bad').textContent.includes('3'), !!I.querySelector('.fi-st:not(.bad)'),
      I.querySelector('.fi-hp') === first, Math.abs(parseFloat(I.querySelector('.fi-hp .v').style.width) - 50) < 1];
  });
  h.eq(r, [true, true, true, true, true, true, true, true, true], 'kart ' + JSON.stringify(r));
  // hedef değişince yeniden kurulur, kimse yokken gizlenir
  h.eq(await page.evaluate(() => { G.bt.hover = G.bt.heroes[0]; updBattleUI(); const a = $('btInfo').classList.contains('p'); G.bt.hover = null; updBattleUI(); return [a, $('btInfo').hidden]; }), [true, true], 'degisim');
};
