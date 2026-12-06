// Zindan II: girişler kenarda, gövdeli çarpışma, kollar + duvar yazısı, sıralı levhalar, alev ızgarası
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(async () => {
    const p = G.p, o = {}; await enterZone(3); p.lvl = 26; recalc(p); G._dgL = null; dgEnsure();
    const L = G.events.filter(e => e.k === 'dgent'); o.edge = L.length >= 2 && L.every(e => Math.min(e.x, WZ.w - e.x, e.y, WZ.h - e.y) < 900);
    let D = null, E = null; for (const e of L.sort((a, b) => b.tier - a.tier)) { for (let k = 0; k < 12 && !(D && D.lever); k++) D = dgGen(e, k); if (D && D.lever) { E = e; break; } }
    o.lever = !!(D && D.lever);
    if (D && D.lever) { const ri = +Object.keys(D.lever)[0], T = D.objs.find(q => q.k === 'tablet' && q.room === ri), Ls = D.objs.filter(q => q.k === 'lever' && q.room === ri);
      DG = D; G.dg = D; D.t = 0; D.got = { gold: 0, items: [] }; dgUse(D, T); const wrong = Ls.find(l => l.idx !== T.order[0]); dgUse(D, wrong); o.wrongReset = D.lever[ri].pos === 0;
      for (const i of T.order) dgUse(D, Ls.find(l => l.idx === i)); o.solved = T.done === 1; dgGateCheck(D); o.gate = D.gates.filter(g => g.need === 'lever').every(g => g.open); }
    const S = D && Object.values(D.simon)[0]; if (S) { S.show = -1; const wrong = S.plates[S.order[1]]; dgPlateStep(D, wrong); o.simWrong = S.pos === 0; S.show = -1; S.pos = 0; for (const q of S.plates) { q.on = 0; } for (const i of S.order) dgPlateStep(D, S.plates[i]); o.simDone = S.done === 1; } else o.simWrong = o.simDone = 'nosimon';
    o.free = D ? !dgFree(D, D.rooms[0].x * DGT + 2, (D.rooms[0].y + 1) * DGT) : false;
    DG = null; G.dg = null; return o;
  });
  h.ok(R.edge, 'girisler_kenarda'); h.ok(R.lever, 'kol_bulmacasi'); h.ok(R.wrongReset, 'yanlis_kol_sifirlar'); h.ok(R.solved && R.gate, 'kol_cozulur_kapi');
  h.ok(R.simWrong === true || R.simWrong === 'nosimon', 'yanlis_levha'); h.ok(R.simDone === true || R.simDone === 'nosimon', 'sirali_levha'); h.ok(R.free, 'duvar_carpisma');
};
