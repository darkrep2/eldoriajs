// Kombo ve yuva durumları: bölgeyi kıracak yetenek kombo görünür, kombolu kullanım zinciri artırır ve hasarı yükseltir,
// kombosuz kullanım ya da düz saldırı zinciri sıfırlar; yuva hazır / kaynak yetmiyor / bekliyor / kombo durumlarını gösterir
module.exports = async (page, h) => {
  await h.boot(page);
  await page.evaluate(() => { const p = G.p; p.lvl = 20; recalc(p); p.hp = p.maxHp; p.tree = { w_nester: 1, w_okuma: 1 }; p.loadout = ['w_nester', 'w_okuma']; p.rage = 100; });
  await h.battle(page, 'wolf', 3);
  await page.evaluate(() => { const bt = G.bt, me = bt.heroes.find(x => x.isP); if (bt.pending.u !== me) { bt.pending = { u: me, res: bt.pending.res }; showMenu('main'); } });

  const r = await page.evaluate(async () => {
    const u = G.bt.heroes.find(x => x.isP), f = G.bt.foes[0], nes = u.skills.find(s => s.id === 'w_nester');
    f.hp = f.maxHp = 999999;
    const o = {};
    o.ready = slotState(u, nes, f).k;
    cntSet(f, 'wound', 2, 'arm');
    o.combo = comboOf(u, nes, f); o.comboState = slotState(u, nes, f).k;
    // kombolu kullanım: zincir 1, hasar çarpanı uygulanır
    await perform(u, { kind: 'skill', skill: nes, target: f }); o.chain1 = u.chain; o.broke = isBroken(f, 'arm');
    // kombosuz kullanım zinciri sıfırlar
    u.cdl = {}; u.mp = 100; await perform(u, { kind: 'skill', skill: nes, target: f }); o.chain2 = u.chain;
    // kaynak yetmiyor / bekliyor
    u.cdl = {}; u.mp = 0; o.poor = slotState(u, nes, f).k;
    u.mp = 100; cdUse(u, Object.assign({}, nes, { cd: 2 })); o.cd = slotState(u, Object.assign({}, nes, { cd: 2 }), f).k;
    return o;
  });
  h.eq(r.ready, 'ready', 'hazir');
  h.eq(r.combo, 'Kol kırılır', 'kombo_tahmini');
  h.eq(r.comboState, 'combo', 'kombo_durumu');
  h.eq([r.chain1, r.broke], [1, true], 'zincir_artar');
  h.eq(r.chain2, 0, 'kombosuz_sifirlar');
  h.eq(r.poor, 'poor', 'kaynak_yetmiyor');

  // zincir hasarı artırır
  h.ok(await page.evaluate(() => { const u = G.bt.heroes.find(x => x.isP), f = G.bt.foes[0]; let a = 0, b = 0; for (let i = 0; i < 40; i++) { u._cmb = 0; a += calcHit(u, f, { pow: 1 }, 'phys').d || 0; u._cmb = .3; b += calcHit(u, f, { pow: 1 }, 'phys').d || 0; } u._cmb = 0; return b > a * 1.15; }), 'zincir_hasari');

  // yuvalar durum sınıflarını taşır
  h.ok(await page.evaluate(() => { const u = G.bt.heroes.find(x => x.isP); u.mp = 0; u.cdl = {}; $('cmdbar')._k = null; renderCmdBar(); return !!$('cmdbar').querySelector('.sb-slot.poor .sb-need'); }), 'yuva_kaynak_cizgisi');

  // Öfke bedelleri artık spam'e izin vermiyor: en ucuz aktif en az 15
  h.ok(await page.evaluate(() => TREES.warrior[0].nodes.filter(n => n.kind === 'a').every(n => n.rage >= 15)), 'ofke_bedelleri');
};
