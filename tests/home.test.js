// Yerleşke: dinlenme + dinlenmiş tecrübe, bahçe ek/hasat, sefer gönder/topla, ganimet duvarı bonusu, yükseltme, panel
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(() => {
    const p = G.p, o = {}; p.lvl = 20; recalc(p);
    p.hp = 1; home().rest = 0; o.rest = homeRest() && p.hp === p.maxHp && p.rested > 0; o.cd = !homeRest();
    const r0 = p.rested; G.bt = {}; const x0 = p.xp; addXp(100); G.bt = null; o.restXp = p.xp - x0 > 100 && p.rested < r0;
    p.mats['Gümüşyaprak'] = 1; o.plant = homePlant(0, 'Gümüşyaprak') && p.mats['Gümüşyaprak'] === 0; o.early = homeHarvest(0) === 0;
    home().plots[0].t -= 21 * 6e4; o.harv = homeHarvest(0) >= 3 && p.mats['Gümüşyaprak'] >= 3;
    p.allies = { fenra: { lv: 20, hp: 1, mp: 1 } }; p.team = []; o.send = homeSend('fenra', 0); o.busy = !homeSend('fenra', 0);
    act('team:fenra'); o.block = !p.team.includes('fenra');
    home().exp.fenra.t -= 61 * 6e4; const g0 = p.gold; o.coll = !!homeCollect('fenra') && p.gold > g0 && !home().exp.fenra;
    p.bossK = {}; recalc(p); const hp0 = p.maxHp; p.bossK = { 0: 1, 1: 1 }; recalc(p); o.troph = p.maxHp === Math.round(hp0 * 1.02);
    p.gold = 1e6; Object.assign(p.mats, { 'Meşe Kütüğü': 20, 'Bakır Cevheri': 15 }); o.up = homeUpgrade() && home().lv === 1 && p.mats['Meşe Kütüğü'] === 0;
    act('home'); const b = $('homeBody').innerHTML; o.panel = $('pHome').classList.contains('open') && b.includes('Ganimet Duvarı') && b.includes('Bahçe') && b.includes('Seferler') && b.includes('Meslekleri aç');
    o.bar = !!document.querySelector('#bar .mb3[data-act="home"]');
    return o;
  });
  for (const k of ['rest', 'cd', 'restXp', 'plant', 'early', 'harv', 'send', 'busy', 'block', 'coll', 'troph', 'up', 'panel', 'bar']) h.ok(R[k], 'yerleske_' + k);
};
