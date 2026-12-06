// Ön sıra canlıyken yakın dövüş arka sıraya ulaşamaz
module.exports = async (page, h) => {
  await h.boot(page);
  await page.evaluate(() => {
    const e = makeMapEnemy('wolf', G.p.x + 40, G.p.y, 3, false); e.pack = ['wolf']; G.enemies.push(e);
    startBattle(e, 'player');
  });
  await page.waitForFunction(() => G.bt && G.bt.pending && G.bt.pending.u.isP, null, { timeout: 20000 });
  h.eq(await page.evaluate(async () => {
    const bt = G.bt; if (bt.foes.length < 2) { const n = newFoe('wolf', 3, false, true); placeUnit(n, 1010, 470); bt.foes.push(n); bt.all.push(n); assignRows(bt.foes); }
    const front = bt.foes.find(f => f.row === 'front'), back = bt.foes.find(f => f.row === 'back');
    for (const f of bt.foes) f.hp = f.maxHp = 99999;
    const hero = bt.heroes[0];
    const _r = Math.random; Math.random = () => .5; // ıska ihtimali testi titretmesin
    try { await perform(hero, { kind: 'skill', skill: { n: 'Deneme', tgt: 'one', melee: true, cost: 0, do: [{ t: 'dmg', pow: 1 }] }, target: back }); } finally { Math.random = _r; }
    return [!!front && !!back, back.hp === back.maxHp, front.hp < front.maxHp];
  }), [true, true, true], 'arka_sira_korunur');
};
