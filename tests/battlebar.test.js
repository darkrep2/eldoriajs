// Komuta çubuğu: yalnız oyuncu tarafının sırasında görünür, sıradaki birimin yeteneklerini gösterir, eski menüyü içine alır
module.exports = async (page, h) => {
  await h.boot(page);
  await page.evaluate(() => {
    const p = G.p; p.lvl = 20; recalc(p); p.hp = p.maxHp;
    const s = allyStats('fenra', p.lvl); p.allies.fenra = { hp: s.maxHp, mp: s.maxMp }; p.team = ['fenra'];
    p.tree = { w_nester: 1 }; p.loadout = ['w_nester'];
  });
  await h.battle(page, 'wolf', 3);
  // sırayı oyuncuya ver
  await page.evaluate(() => { const bt = G.bt, me = bt.heroes.find(x => x.isP); if (bt.pending.u !== me) { const r = bt.pending.res; bt.pending = { u: me, res: r }; showMenu('main'); } });
  await page.waitForTimeout(400);

  // oyuncunun sırası: çubuk görünür, eylem düğmeleri çubukta, eski menü gizli
  h.eq(await page.evaluate(() => {
    const B = $('cmdbar');
    return [!!B && !B.hidden, ['attack', 'guard', 'items', 'flee'].every(a => !!B.querySelector('[data-bact="' + a + '"]')), $('btCmd').hidden, !!B.querySelector('[data-key="1"][data-bact]')];
  }), [true, true, true, true], 'oyuncu_sirasi');

  // sol kutu (portre/kaynak) yok, yuvalar büyük
  h.eq(await page.evaluate(() => { const B = $('cmdbar'); return [!!B.querySelector('.cb-who'), B.querySelector('.sb-slot').getBoundingClientRect().width >= 70]; }), [false, true], 'buyuk_yuvalar');

  // sıra kimsede değilken (düşman turu) çubuk gizli
  h.eq(await page.evaluate(async () => { const pd = G.bt.pending; G.bt.pending = null; renderCmdBar(); const hid = $('cmdbar').hidden; G.bt.pending = pd; renderCmdBar(); return hid; }), true, 'dusman_turunda_gizli');

  // yoldaşın sırası: çubuk yoldaşın yeteneklerini gösterir, 1 tuşu yoldaşın 1. yeteneğini kullanır
  h.eq(await page.evaluate(async () => {
    const bt = G.bt, ally = bt.heroes.find(x => !x.isP); let got = null;
    ally.mp = ally.maxMp;
    const old = bt.pending; bt.pending = { u: ally, res: a => { got = a; } };
    renderCmdBar();
    const shown = [...$('cmdbar').querySelectorAll('.sb-slot[data-bact]')].length;
    window.dispatchEvent(new KeyboardEvent('keydown', { key: '1' }));
    await new Promise(r => setTimeout(r, 50));
    if (bt.targeting) bt.targeting.cb(bt.foes[0]);
    bt.pending = old;
    return [shown === Math.min(8, ally.skills.length), got && got.kind, got && got.skill && got.skill.n === ally.skills[0].n];
  }), [true, 'skill', true], 'yoldas_yetenekleri');

  // düşman bilgi paneli yaraları gösterir
  h.ok(await page.evaluate(() => {
    const f = G.bt.foes[0]; cntSet(f, 'wound', 2, 'arm'); cntSet(f, 'wound', 3, 'leg');
    G.bt.hover = f; updBattleUI(); const t = $('btInfo').textContent; return t.includes('Kol') && t.includes('Bacak') && t.includes('kırık');
  }), 'bilgi_paneli_yaralar');
};
