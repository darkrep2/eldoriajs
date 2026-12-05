/* ================= BÖLGE İLERLEYİŞİ =================
   WoW gibi yumuşak geçiş: gri yaratık ve seviyesini geçtiğin görev az tecrübe verir (balance.js),
   bölgenin üst seviyesine yaklaşınca görev veren seni bir sonraki bölgeye yollar. Yeni bölgeye
   girdiğin an görev tamamlanır: bol tecrübe, altın ve bir eşya. */
ZONES.forEach((Zn, zi) => {
  const next = ZONES[zi + 1], qg = Zn.npcs && (Zn.npcs.find(n => n.role === 'quest') || Zn.npcs[0]); if (!next || !qg) return;
  const id = 'q' + zi + '_go';
  addQ(id, { z: zi, npc: qg.id, pre: 0, kind: 'ev', ev: 'go', n: 1, goZ: zi + 1, min: Math.max(1, Zn.lv[1] - 1), lv: Zn.lv[1] + 1, xpf: .6, gf: 2, item: 3,
    t: 'Yeni Ufuklar: ' + next.name,
    tx: Zn.name + ' artık sana dar geliyor. ' + next.name + ' (Sv ' + next.lv[0] + '–' + next.lv[1] + ') yolunu tutan kervanlar orada güçlü birine ihtiyaç duyuyor. Portaldan geç; oraya vardığın an ödülün senin.' });
  qg.quests = (qg.quests || []).concat([id]);
});
{ const _ez = enterZone; enterZone = async function (zi) {
  const r = await _ez.apply(this, arguments); const p = G.p; if (!p || !p.q) return r;
  try {
    for (const id in p.q) { const q = QS[id]; if (q && q.ev === 'go' && q.goZ === G.zi) { p.q[id].n = 1; turnQ(id); banner('Yeni bölge: ' + G.Z.name, 'Önerilen seviye ' + G.Z.lv[0] + '–' + G.Z.lv[1] + ' · burada daha iyi ganimet ve yeni görevler var'); } }
  } catch (e) { console.warn(e); }
  return r;
}; }
// görev izleyicide: hangi portaldan geçileceği
{ const _qe = qEv; qEv = function (k, n) { if (k === 'go') return; return _qe.apply(this, arguments); }; }
