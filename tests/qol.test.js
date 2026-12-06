// Kolaylıklar: sekmeler sıfırlanır, çöp kutusu, balık zorluğu nadirliğe göre, bölüm seçenekleri bölgeye özel, tecrübe ve nadir yaratık dengesi
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(() => {
    const p = G.p, o = {};
    const shop = G.npcs.find(n => n.role === 'shop'); G.shopTab = 'mal'; closeAll(true); openNpc(shop); o.tab = G.shopTab === 'al';
    G.shopTab = 'mal'; openNpc(shop); o.keep = G.shopTab === 'mal'; closeAll(true);
    const it = genItem(5, 1, "helm", p.cls); p.bag.push(it); const g0 = p.gold; G.selItem = { where: 'bag', id: it.id }; openPanel('pInv'); renderInv();
    o.btn = !!document.querySelector('#detail .trash'); act('trash:' + it.id); o.ask = p.bag.includes(it); act('trash:' + it.id); o.gone = !p.bag.includes(it) && p.gold === g0;
    p.mats['Kurt Kürkü'] = 5; act('trashm:' + encodeURIComponent('Kurt Kürkü')); act('trashm:' + encodeURIComponent('Kurt Kürkü')); o.mat = p.mats['Kurt Kürkü'] === 0; closeAll(true);
    o.ease = FISH_EASE[0][0] < FISH_EASE[4][0] && FISH_EASE[0][1] > FISH_EASE[4][1];
    storyIntro(1); const got = DLG && [DLG.lines, DLG.opt]; dlgClose();
    o.story = got && got[1].choices[0][0] !== CHOICES[0][0] && got[0][0][1].startsWith(ZONES[1].name);
    o.xp = [xpFor(EN.wolf, 10, false, 14), xpFor(EN.wolf, 1, false, 1) <= Math.ceil(need(1) / 25)];
    return o;
  });
  for (const k of ['tab', 'keep', 'btn', 'ask', 'gone', 'mat', 'ease', 'story']) h.ok(R[k], 'qol_' + k);
  h.eq(R.xp, [0, true], 'tecrube_dengesi');
};
