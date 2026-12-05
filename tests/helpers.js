// Oyun içi testler için ortak yardımcılar
const assert = require('assert');
module.exports = {
  // oyunu açar, yeni bir Savaşçı yaratır, oynanır hale gelene kadar bekler
  async boot(page, cls) {
    await page.waitForFunction(() => window.__eld && __eld.G.scene === 'title', null, { timeout: 30000 });
    await page.evaluate(c => {
      G.testFast = true;
      CC.cls = c || 'warrior';
      startGame();
    }, cls || 'warrior');
    await page.waitForFunction(() => G.scene === 'play' && G.p && G.W, null, { timeout: 30000 });
    await page.evaluate(() => { G.testFast = true; const i = document.getElementById('intro'); if (i) i.remove(); });
  },
  // verilen türde bir düşmanla savaş başlatır, sıra oyuncuya gelene kadar bekler
  async battle(page, type, lvl) {
    await page.evaluate(([t, l]) => {
      const e = makeMapEnemy(t, G.p.x + 40, G.p.y, l || 1, false);
      G.enemies.push(e); startBattle(e, 'player');
    }, [type, lvl]);
    await page.waitForFunction(() => G.bt && G.bt.pending && G.bt.pending.u.side === 'p', null, { timeout: 20000 });
  },
  eq(a, b, msg) { assert.deepStrictEqual(a, b, msg); },
  ok(v, msg) { assert.ok(v, msg); },
};
