// Mekanik sözlüğü: sayaçlar, tetikleyiciler, koşullar, sınırlar, açıklamalar
module.exports = async (page, h) => {
  await h.boot(page);
  await h.battle(page, 'wolf', 2);
  // isabet/kaçınma rastgeleliği testleri titretmesin: zarı sabitle
  await page.evaluate(() => { const r = Math.random; let k = 0; Math.random = () => (k++ % 2 ? .37 : .61); window._rnd0 = r; });
  const foe = () => 'G.bt.foes[0]';

  // sayac_ekle_oku
  h.eq(await page.evaluate(() => { const f = G.bt.foes[0]; cntAdd(f, 'wound', 2, 'arm'); return cnt(f, 'wound', 'arm'); }), 2, 'sayac_ekle_oku');

  // tetik_vurunca: kahraman vurunca hedefe 1 yara
  h.eq(await page.evaluate(async () => {
    const hero = G.bt.heroes[0], f = G.bt.foes[0]; f.cnt = {}; f.hp = f.maxHp = 99999;
    on('hit', hero, { do: [{ t: 'cnt', key: 'wound', n: 1, region: 'hit' }] });
    await perform(hero, { kind: 'attack', target: f });
    off(hero);
    return cnt(f, 'wound');
  }), 1, 'tetik_vurunca');

  // kosul_durum: kanama yoksa hasar yok, varsa var
  h.eq(await page.evaluate(async () => {
    const hero = G.bt.heroes[0], f = G.bt.foes[0]; f.st = {}; f.hp = f.maxHp;
    const sk = { id: 't', n: 'Deneme', if: [{ has: 'status', k: 'bleed' }], do: [{ t: 'dmg', pow: 1 }] };
    const hp0 = f.hp; await runRecipe(hero, sk, [f]); const a = f.hp === hp0;
    f.st.bleed = 3; await runRecipe(hero, sk, [f]); const b = f.hp < hp0;
    return [a, b];
  }), [true, true], 'kosul_durum');

  // tetik_zinciri_sinirli: vuruş → hasar → vuruş döngüsü derinlik 4'te durur
  h.eq(await page.evaluate(async () => {
    const hero = G.bt.heroes[0], f = G.bt.foes[0]; f.hp = f.maxHp = 99999; f.lvl = hero.lvl; let n = 0;
    on('hit', hero, { do: [{ t: 'custom', fn: '_say' }, { t: 'dmg', pow: .01 }] });
    MECH_FN._say = () => { n++; };
    await perform(hero, { kind: 'attack', target: f });
    off(hero); delete MECH_FN._say;
    return n;
  }), 4, 'tetik_zinciri_sinirli');

  // aciklama_uretir
  const d = await page.evaluate(() => describeSkill({ do: [{ t: 'dmg', pow: 1.4 }, { t: 'status', k: 'bleed', ch: .5, dur: 3 }] }));
  h.ok(d.includes('×1.4') && d.includes('Kanama'), 'aciklama_uretir: ' + d);

  // olu_hedefe_tetik_yok: öldüren vuruştan sonra sıçrama ölüye işlemez, savaş biter
  await page.evaluate(() => {
    const hero = G.bt.heroes[0], f = G.bt.foes[0]; f.hp = 1;
    on('hit', hero, { do: [{ t: 'jump', do: [{ t: 'dmg', pow: 1 }] }] });
    G.bt.pending.res({ kind: 'attack', target: f });
  });
  await page.waitForFunction(() => !G.bt || G.bt.foes.every(f => !f.alive) && $('pVic').classList.contains('open'), null, { timeout: 15000 });
};
