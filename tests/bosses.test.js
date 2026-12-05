// Bölge bosslarının imza mekanikleri: her biri haber verir ve karşılığı işler
module.exports = async (page, h) => {
  await h.boot(page);
  await page.evaluate(() => { const p = G.p; p.lvl = 30; recalc(p); p.hp = p.maxHp; const s = allyStats('fenra', 30); p.allies.fenra = { hp: s.maxHp, mp: s.maxMp }; p.team = ['fenra']; });
  const R = await page.evaluate(async () => {
    const o = { keys: Object.keys(BKIT).length, zones: ZONES.filter(Z => BKIT[Z.boss]).length };
    // her bossu kendi savaşında kur: mekanikler eklenmiş mi, savaş başı duyurusu var mı
    const mk = async key => {
      if (G.bt) { G.bt.abort = true; G.bt = null; G.scene = 'play'; setBattleUI(false); }
      const e = makeMapEnemy(key, G.p.x + 40, G.p.y, 30, false); G.enemies.push(e); startBattle(e, 'player');
      for (let i = 0; i < 400 && !(G.bt && G.bt.pending && G.bt.pending.u.side === 'p'); i++) await new Promise(r => setTimeout(r, 25));
      const b = G.bt.foes.find(f => f.type === key); b.hp = b.maxHp = 9999999; return b;
    };
    let b = await mk('vorgath'); o.mech = b.mech.filter(m => m.startsWith('b_'));
    // yutma: iki kahraman varken birini yutar; bossa yeterli hasar verilince çıkar
    b.bT = 1; await mechTurn(b); const sw = G.bt.heroes.find(x => x.bswal); o.swal1 = [!!sw, sw && sw.st.stun > 0];
    dmgIn(b, Math.round(b.maxHp * .13), G.bt.heroes.find(x => x.isP)); o.swal2 = [!!sw.bswal, !sw.st.stun];
    // kan emme: kahramana vurunca iyileşir; saldırı düşüklüğü varken ememez
    b.hp = 1000; dmgIn(G.bt.heroes[0], 100, b); o.drain1 = b.hp; b.st.atkdn = 2; b.hp = 1000; dmgIn(G.bt.heroes[0], 100, b); o.drain2 = b.hp;
    // mühür: kahraman sayaç bitmeden bossa vurursa kırılır
    b = await mk('mortis'); const me = G.bt.heroes.find(x => x.isP);
    b.bT = 2; me.bdoom = null; await mechTurn(b); const dm = G.bt.heroes.find(x => x.bdoom); o.doom1 = !!dm;
    dmgIn(b, Math.round(dm.maxHp * .11), dm); o.doom2 = !!dm.bdoom;
    // koruma bağı: çağrılan muhafız yaşadıkça %50 az hasar
    b.bT = 3; await mechTurn(b); const gd = G.bt.foes.filter(f => f.alive && f.bguard === b); o.guard1 = gd.length;
    const d1 = dmgIn(b, 1000, me); for (const f of gd) f.alive = false; const d2 = dmgIn(b, 1000, me); o.guard2 = [d1, d2];
    // imza: güç toplar; bölgesi kırılınca biter ve sersemler
    b = await mk('arachnea'); b.bT = 2; await mechTurn(b); o.sig1 = [!!b.charging, b.intent && b.intent.kind];
    cntSet(b, 'wound', 3, 'leg'); onBreak(b, 'leg'); o.sig2 = [!!b.charging, b.st.stun > 0];
    b.bT = 5; b.st = {}; await mechTurn(b); o.sig3 = !!b.charging;
    // ayna: fizikselde fiziksel vuruşun %40'ı geri döner
    b = await mk('xylara'); me.hp = me.maxHp; b.bmir = 'phys'; await mechAfterHit(me, b, { d: 100 }, 'phys'); o.mir1 = me.maxHp - me.hp; me.hp = me.maxHp; await mechAfterHit(me, b, { d: 100 }, 'fire'); o.mir2 = me.maxHp - me.hp;
    // uyum: son vurulan elemente direnç
    b = await mk('zahrazar'); b.blast = 'ice'; b.bT = 2; b.charging = null; await mechTurn(b); o.shift = b.res.includes('ice');
    // öfke: her tur artar, bölünce düşer
    b = await mk('lycaon'); b.brage = 0; for (let i = 0; i < 4; i++) { b.bT = 10 + i * 4 + 1; await mechTurn(b); } o.rage1 = b.brage; await emit('interrupt', { src: me, tgt: b }); o.rage2 = b.brage;
    if (G.bt) { G.bt.abort = true; G.bt = null; G.scene = 'play'; setBattleUI(false); }
    return o;
  });
  h.eq([R.keys, R.zones], [24, 24], 'her_bolge_bossu');
  h.eq(R.mech, ['b_vorgath_swallow', 'b_vorgath_drain'], 'mekanik_listesi');
  h.eq(R.swal1, [true, true], 'yutar'); h.eq(R.swal2, [false, true], 'yutulan_kurtulur');
  h.eq([R.drain1, R.drain2], [1035, 1000], 'kan_emme');
  h.eq([R.doom1, R.doom2], [true, false], 'muhur_kirilir');
  h.eq(R.guard1, 1, 'muhafiz_cagirir'); h.eq(R.guard2, [600, 1000], 'koruma_bagi');
  h.eq(R.sig1, [true, 'charge'], 'imza_guc_toplar'); h.eq(R.sig2, [false, true], 'bolge_kirilinca_biter'); h.eq(R.sig3, false, 'kirik_bolgeyle_yok');
  h.eq([R.mir1, R.mir2], [40, 0], 'ayna');
  h.ok(R.shift, 'uyum');
  h.eq([R.rage1, R.rage2], [4, 1], 'savas_cigligi');
};
