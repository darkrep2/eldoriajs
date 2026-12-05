// Balıkçılık v3: türe özel davranış, kusursuz yakalama, balık rehberi
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(async () => {
    const p = G.p, o = {}; const sp = { px: p.x + 30, py: p.y, cd: 0 };
    const _r = fishRoll; fishRoll = () => FISH.find(f => f[0] === 'Ejder Pulu Balık');
    fishStart(sp); const F = G.fish; o.mv = [F.mv, !!F.pf, document.querySelector('#fcv').width];
    // balık davranışını sür: atılgan balık bekler sonra hızla atılır
    F.intro = 0; let maxV = 0; for (let i = 0; i < 400; i++) { F.t += .02; fishAI(F, .02); maxV = Math.max(maxV, Math.abs(F.fv)); } o.burst = maxV;
    // kusursuz: çubuğu balığın üstünde tutarak bitir
    F.perfect = true; F.prog = .99; F.in = true; const n0 = profGet('fish').xp + profGet('fish').lv * 1000; fishEnd(true);
    o.dex = p.fishDex['Ejder Pulu Balık']; o.xp = profGet('fish').xp + profGet('fish').lv * 1000 > n0;
    // hayalet somon görünmez olabilir
    fishRoll = () => FISH.find(f => f[0] === 'Hayalet Somon'); sp.cd = 0; fishStart(sp); const S = G.fish; S.intro = 0; let minV = 1; for (let i = 0; i < 300; i++) { S.t += .02; fishAI(S, .02); minV = Math.min(minV, S.vis); } o.ghost = minV;
    fishDraw(); fishEnd(false, 'test'); fishRoll = _r; closeAll(true);
    o.all = FISH.every(f => FPROF[f[0]]);
    return o;
  });
  h.eq(R.mv, ['burst', true, 200], 'tur_davranisi');
  h.ok(R.burst > 1, 'atilgan_hizli');
  h.ok(R.dex && R.dex.n === 1 && R.dex.best > 0, 'balik_rehberi'); h.ok(R.xp, 'kusursuz_tecrube');
  h.ok(R.ghost < .3, 'hayalet_gorunmez');
  h.ok(R.all, 'tum_turlerin_profili');
};
