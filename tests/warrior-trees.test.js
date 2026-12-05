// Savaşçının dokuz ağacının kuralları gerçekten işliyor mu: yankı, hüküm, borç, yemin, ruh, çarpışma, dövme, lanet, niyet
module.exports = async (page, h) => {
  await h.boot(page);
  await page.evaluate(() => { const p = G.p; p.lvl = 60; recalc(p); p.hp = p.maxHp; p.tree = {}; p.loadout = []; });
  await h.battle(page, 'wolf', 30);
  const R = await page.evaluate(async () => {
    const bt = G.bt, u = bt.heroes.find(x => x.isP), f = bt.foes[0], N = id => findNode('warrior', id), S = (id, lv, pk) => nodeSkill(N(id), lv || 1, pk);
    f.hp = f.maxHp = 9999999; const o = {};
    const use = async (id, t, pk) => { u.mp = 100; u.cdl = {}; await perform(u, { kind: 'skill', skill: S(id, 1, pk), target: t || f }); };
    // yankı: bir sonraki turunun başında yarı güçle tekrar
    await use('ye_kesik'); o.echo1 = cnt(u, 'echo'); const h0 = f.hp; bt.round++; await runDelayed(u); o.echo2 = [cnt(u, 'echo'), f.hp < h0];
    // hüküm: 3 tur sonra patlar; Saati Çal hemen patlatır
    await use('kq_muhur'); o.doom1 = cnt(f, 'doom'); const h1 = f.hp; await use('kq_cal'); o.doom2 = [cnt(f, 'doom'), f.hp < h1];
    // borç: Kan Senedi ile hasarın %40'ı borca; vade dolunca bir anda gelir (1 canın altına indirmez)
    u.fl = {}; await runList(u, [FLAG('debtShare', .4)], [u], {}); u.hp = u.maxHp;
    const d = dmgIn(u, 100, f); o.debt1 = [d, cnt(u, 'debt'), cnt(u, 'debtT')];
    u.hp = u.maxHp; for (let i = 0; i < 3; i++) await debtDue(u); o.debt2 = [cnt(u, 'debt'), u.hp === u.maxHp - 40];
    // yemin: savunmazsan ödül; savunursan bozulur
    u.fl = {}; await use('yt_kalkansiz'); const m0 = u.mp; await oathTick(u); await oathTick(u); o.oath1 = [cnt(u, 'oath'), u.mp > m0 || u.st.atkup > 0];
    await use('yt_kalkansiz'); oathCheck(u, { kind: 'guard' }); await oathTick(u); o.oath2 = [!!u.oath, !!u.st.defdn, cnt(u, 'oath')];
    // ruh ve hayalet: ruhlar hayalete döner, hayaletler son yeteneği tekrarlar
    cntSet(u, 'soul', 3); await use('ye_kesik'); u.mp = 100; await runList(u, [{ t: 'ghost', cost: 1, max: 2, turns: 2, k: .3 }], [u], {});
    o.ghost1 = [cnt(u, 'soul'), u.ghosts.length]; const h2 = f.hp; await ghostsAct(u); o.ghost2 = [f.hp < h2, u.ghosts.length];
    // çarpışma: öndeki hedef arkadakiyle yer değiştirir
    const nf = newFoe('wolf', 30, false, true); placeUnit(nf, f.x + 140, f.y); nf.hp = nf.maxHp = 9999999; bt.foes.push(nf); bt.all.push(nf); assignRows(bt.foes);
    const r0 = [f.row, nf.row]; await use('yc_carp', f); o.slam = [r0, [f.row, nf.row]];
    // dövme: parçalar silaha döner
    u.cnt.shard = {}; cntAdd(u, 'shard', 2, 'bone'); cntAdd(u, 'shard', 1, 'fire'); await use('sd_dov', u); o.forge = [!!u.forged, u.forged && u.forged.bone, cnt(u, 'shard')];
    const _r = Math.random; Math.random = () => .5; const a1 = calcHit(u, f, { pow: 1 }, 'phys').d; u.forged = null; const a0 = calcHit(u, f, { pow: 1 }, 'phys').d; Math.random = _r; o.forgeDmg = a1 > a0;
    // lanet: takımın kötü etkisi lanete döner, lanet hasarı artırır, dağıtılınca düşmana geçer
    u.st = { poison: 3 }; cntSet(u, 'curse', 0); await use('ly_yut', u); o.curse1 = [cnt(u, 'curse'), !!u.st.poison];
    let c0 = 0, c1 = 0; for (let i = 0; i < 30; i++) { cntSet(u, 'curse', 0); c0 += calcHit(u, f, { pow: 1 }, 'phys').d; cntSet(u, 'curse', 6); c1 += calcHit(u, f, { pow: 1 }, 'phys').d; } o.curse2 = c1 > c0 * 1.15;
    for (const x of bt.foes) x.st = {}; await use('ly_dagit', u); o.curse3 = [cnt(u, 'curse') < 6, bt.foes.some(x => Object.keys(x.st).some(k => BADST.includes(k)))];
    // niyet: büyüye hazırlanan bölünür, karşılık duruşu hasarı keser ve karşılık verir
    f.intent = { kind: 'skill', spec: { pow: 2, n: 'Büyü' } }; await use('no_bol'); o.intent1 = f.intent.kind;
    await use('no_karsi', u); const dd = dmgIn(u, 100, f); o.intent2 = [dd, !!u._ripo];
    return o;
  });
  h.eq(R.echo1, 1, 'yanki_birakir'); h.eq(R.echo2, [0, true], 'yanki_patlar');
  h.eq(R.doom1, 3, 'hukum_saati'); h.eq(R.doom2, [0, true], 'hukum_patlar');
  h.eq(R.debt1, [60, 40, 3], 'borca_yazar'); h.eq(R.debt2, [0, true], 'borc_vadesi');
  h.eq(R.oath1, [1, true], 'yemin_tutulur'); h.eq(R.oath2, [false, true, 1], 'yemin_bozulur');
  h.eq(R.ghost1, [1, 2], 'ruh_hayalet'); h.eq(R.ghost2, [true, 2], 'hayalet_tekrarlar');
  h.eq(R.slam, [['front', 'back'], ['back', 'front']], 'carpisma_yer_degistirir');
  h.eq(R.forge, [true, 2, 0], 'dovme'); h.ok(R.forgeDmg, 'dovme_hasari');
  h.eq(R.curse1, [2, false], 'lanet_yutar'); h.ok(R.curse2, 'lanet_gucu'); h.eq(R.curse3, [true, true], 'lanet_dagitir');
  h.eq(R.intent1, 'attack', 'niyet_bolunur'); h.eq(R.intent2, [30, true], 'karsilik');
};
