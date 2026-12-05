// Yoldaş otomatiği: açıkken yoldaşın sırası sorulmadan geçer; canı az olanı iyileştirir
module.exports = async (page, h) => {
  await h.boot(page);
  await page.evaluate(() => { const p = G.p; p.lvl = 20; recalc(p); p.hp = p.maxHp; const s = allyStats('fenra', p.lvl); p.allies.fenra = { hp: s.maxHp, mp: s.maxMp }; p.team = ['fenra']; });
  await h.battle(page, 'wolf', 3);
  h.ok(await page.evaluate(() => !!$('allyBtn')), 'dugme_var');
  await page.evaluate(() => act('autoally'));
  h.eq(await page.evaluate(() => G.autoAlly), true, 'acik');
  // yoldaşın kararı: kahramanın canı düşükse iyileştirme yeteneği seçer
  h.ok(await page.evaluate(() => {
    const bt = G.bt, me = bt.heroes.find(x => x.isP), al = bt.heroes.find(x => !x.isP); al.mp = al.maxMp; al.cdl = {}; me.hp = Math.round(me.maxHp * .3);
    const a = autoChoose(al); return a.kind === 'skill' && a.skill.heal && (a.target === me || a.skill.tgt === 'allies');
  }), 'iyilestirir');
  // yoldaşın sırası gelince komuta çubuğu açılmaz, oyun kendiliğinden ilerler
  h.ok(await page.evaluate(async () => {
    const bt = G.bt, al = bt.heroes.find(x => !x.isP); const f = bt.foes[0]; f.hp = f.maxHp = 999999; bt.pending = null;
    await takeTurn(al); return !bt.pending || bt.pending.u !== al;
  }), 'sormadan_oynar');
  await page.evaluate(() => act('autoally'));
};
