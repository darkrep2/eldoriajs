// Düşmanın vücut bölgeleri, niyeti ve ön/arka sırası
module.exports = async (page, h) => {
  await h.boot(page);
  await h.battle(page, 'wolf', 3);

  // bolge_kirilir: 3 yara kırar; kolu kırık düşman daha az vurur
  h.eq(await page.evaluate(async () => {
    const hero = G.bt.heroes[0], f = G.bt.foes[0];
    const base = () => { let s = 0; for (let i = 0; i < 200; i++) s += calcHit(f, hero, { pow: 1 }, 'phys').d || 0; return s; };
    const before = base();
    await runRecipe(hero, { do: [{ t: 'cnt', key: 'wound', n: 3, region: 'arm' }] }, [f]);
    const after = base();
    return [isBroken(f, 'arm'), after < before * .8];
  }), [true, true], 'bolge_kirilir');

  // niyet_uygulanir: planlanan niyet türü, yapılan eylemle aynı
  h.ok(await page.evaluate(() => { const f = G.bt.foes[0]; return !!(f.intent && f.intent.kind); }), 'niyet_planlandi');
  h.ok(await page.evaluate(async () => {
    const f = G.bt.foes[0]; let ok = true;
    for (let i = 0; i < 12; i++) {
      f.intent = null; f.charging = null; planIntent(f);
      const want = (f.intent.spec && f.intent.spec.n) || null; let used;
      const _ds = doSpec; doSpec = async (u, s) => { if (u === f) used = (s && s.n) || null; };
      try { await enemyTurn(f); } finally { doSpec = _ds; }
      if (used !== undefined && used !== want) ok = false;
    }
    return ok;
  }), 'niyet_uygulanir');

  // basi_kirik_sadece_temel_saldiri
  h.eq(await page.evaluate(async () => {
    const hero = G.bt.heroes[0], f = G.bt.foes[0];
    await runRecipe(hero, { do: [{ t: 'cnt', key: 'wound', n: 3, region: 'head' }] }, [f]);
    let all = true; for (let i = 0; i < 30; i++) { f.intent = null; planIntent(f); if (f.intent.kind !== 'attack') all = false; }
    return all;
  }), true, 'basi_kirik_sadece_temel_saldiri');
};
