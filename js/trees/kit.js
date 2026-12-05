/* ================= SINIF AĞACI KURUCUSU =================
   cTree(sınıf, id, ad, ikon, kural, örnek zincir, tema, aktifler[8], pasifler[9], imza)
   Kademe, konum, ön koşul ve bedel (yüzde: Öfke'de puan, diğer kaynaklarda havuzun yüzdesi) Savaşçı düzeniyle dağıtılır.
   Bir aktif kendi dallarını (trip) vermezse tema ile üretilir: tema = { tw: 6 kelime, st: [durum, …], sig: ağacın imza etkisi, buff: destek durumu }
     1. basamak: daha güçlü / daha ucuz · 2. basamak: ağacın durumu / ağacın imza etkisi · 3. basamak: çift vuruş (ya da daha güçlü) / daha kısa bekleme (ya da kaynak) */
const KIT = (() => {
  const RAGE = [15, 20, 25, 25, 35, 40, 45, 60], ATIER = [1, 1, 2, 2, 3, 3, 4, 4], APOS = [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [1, 2], [0, 4], [1, 4]];
  const PTIER = [1, 1, 2, 2, 3, 3, 3, 4, 4], PPOS = [[2, 0], [3, 0], [2, 1], [3, 1], [2, 2], [3, 2], [1.5, 3], [2, 4], [3, 4]];
  const CTRL = ['stun', 'freeze', 'sleep'], DOT = ['burn', 'poison', 'bleed'];
  const lastW = n => n.split(' ').slice(-1)[0];
  const fam = ic => String(ic || 'S_Sword').replace(/\d+$/, '');
  const stEff = (k, to) => Object.assign({ t: 'status', k, dur: CTRL.includes(k) ? 1 : DOT.includes(k) ? 3 : 2 }, CTRL.includes(k) ? { ch: .3 } : DOT.includes(k) ? { ch: .7 } : {}, to ? { to } : {});
  const support = a => ['self', 'ally', 'allies', 'dead'].includes(a.tgt);
  const hasDmg = a => (a.do || []).some(e => e.t === 'dmg');
  function autoTrip(a, T, i) {
    const W = T.tw, L = lastW(a.n), f = fam(a.ic), st = T.st || ['defdn'], k1 = st[i % st.length];
    const t2a = support(a) ? { n: W[2] + ' ' + L, ic: f + '01', add: [stEff(T.buff || 'defup', a.tgt === 'self' ? 'self' : 'allies')] } : { n: W[2] + ' ' + L, ic: f + '02', add: [stEff(k1)] };
    const t3a = !support(a) && a.tgt !== 'all' && hasDmg(a) ? { n: W[4] + ' ' + L, ic: f + '05', hits: 2 } : { n: W[4] + ' ' + L, ic: f + '05', pow: .35 };
    const t3b = a.cd ? { n: W[5] + ' ' + L, ic: 'I_Clock', cd: -1 } : { n: W[5] + ' ' + L, ic: 'P_Blue01', add: [{ t: 'rage', n: 10 }] };
    return [[{ n: W[0] + ' ' + L, ic: f + '03', pow: .3 }, { n: W[1] + ' ' + L, ic: 'S_Wind01', cost: -Math.round((a.rage || 20) * .3) }],
      [t2a, { n: W[3] + ' ' + L, ic: f + '04', add: [JSON.parse(JSON.stringify(T.sig))] }], [t3a, t3b]];
  }
  function cTree(cls, id, n, ic, rule, combo, T, A, P, S) {
    TREES[cls] = TREES[cls] || [];
    const acts = A.map((a, i) => Object.assign({ kind: 'a', tier: ATIER[i], pos: APOS[i], rage: RAGE[i] }, i >= 2 ? { req: [A[i - 2].id] } : {}, a));
    acts.forEach((a, i) => { if (!a.trip) a.trip = autoTrip(a, T, i); });
    const nodes = acts.concat(P.map((p, i) => Object.assign({ kind: 'p', tier: PTIER[i], pos: PPOS[i] }, p)))
      .concat([Object.assign({ kind: 'p', tier: 5, pos: [1.5, 5], req: [A[6].id] }, S)]);
    TREES[cls].push({ id, n, ic, rule, combo, nodes });
  }
  // ---- etki kısaltmaları ----
  const E = {
    D: (pow, el, x) => Object.assign({ t: 'dmg', pow }, el && el !== 'phys' ? { el } : {}, x || {}),
    ST: (k, dur, ch, to) => Object.assign({ t: 'status', k, dur }, ch != null ? { ch } : {}, to ? { to } : {}),
    G: (key, n, max) => ({ t: 'gain', key, n: n || 1, max: max || 5 }),
    SP: (key, k, el, min) => Object.assign({ t: 'spendHit', key, k }, el ? { el } : {}, min ? { min } : {}),
    M: (pow, to) => Object.assign({ t: 'mend', pow }, to ? { to } : {}),
    SH: (dur, to) => ({ t: 'shield', dur, to: to || 'self' }),
    R: n => ({ t: 'rage', n }), Z: (pow, el, to) => Object.assign({ t: 'zap', pow }, el ? { el } : {}, to ? { to } : {}),
    F: (k, v) => ({ t: 'custom', fn: 'flag', k, v }), H: (k, v) => ({ t: 'heal', pow: v }),
  };
  return { cTree, E };
})();
