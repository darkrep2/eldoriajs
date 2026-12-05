// Öğrenilen aktif yetenek çubuğa kendiliğinden girer; eski kayıtlarda da yüklemede yerleşir
module.exports = async (page, h) => {
  await h.boot(page, 'bloodknight');
  const R = await page.evaluate(() => {
    const p = G.p; p.lvl = 12; recalc(p); p.tree = {}; p.loadout = []; const T = TREES[p.cls][0];
    for (let i = 0; i < 50; i++) { const n = T.nodes.find(n => canLearn(p, n).ok); if (!n) break; learnNode(p, n.id); }
    const learned = T.nodes.filter(n => n.kind === 'a' && nodeLv(p, n.id)).map(n => n.id);
    const o = { slotted: learned.every(id => p.loadout.includes(id)), n: learned.length };
    const s = JSON.parse(JSON.stringify(serialize(p))); s.loadout = []; const q = restorePlayer(s); o.migrated = learned.every(id => q.loadout.includes(id));
    return o;
  });
  h.ok(R.n >= 2, 'yetenek_ogrenildi ' + R.n);
  h.ok(R.slotted, 'cubuga_girer'); h.ok(R.migrated, 'eski_kayit_yerlesir');
};
