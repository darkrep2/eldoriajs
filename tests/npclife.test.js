// NPC'ler: sohbet konuları, gerçek yeri gösteren söylenti, tanışıklık, kafa üstü balon
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(() => {
    const p = G.p, o = {}; const n = G.npcs.find(x => x.role === 'quest');
    openNpc(n); o.chips = document.querySelectorAll('#npcBody .npctalk .chip').length; o.greet1 = $('npcBody').querySelector('p.say').textContent;
    act('ntalk:zone'); o.zone = $('npcBody').querySelector('p.say').textContent.includes(G.Z.name);
    act('ntalk:rumor'); o.rumor = [!!G.rumorMark, hunts().some(x => x.k === 'rumor')];
    act('ntalk:self'); o.self = $('npcBody').querySelector('p.say').textContent.includes('Ben ');
    closeAll(true); openNpc(n); o.greet2 = $('npcBody').querySelector('p.say').textContent; closeAll(true);
    const s = G.npcs.find(x => x.role === 'shop'); s._bark = { s: 'Deneme', t: 2 }; const c = document.createElement('canvas').getContext('2d'); let drew = false; const _ft = c.fillText; c.fillText = function (t) { if (t === 'Deneme') drew = true; return _ft.apply(this, arguments); }; drawNpcMap(c, s); o.bark = drew;
    return o;
  });
  h.eq(R.chips, 3, 'sohbet_konulari'); h.ok(R.zone, 'bolge_sohbeti'); h.eq(R.rumor, [true, true], 'soylenti_isareti');
  h.ok(R.self, 'kendisi'); h.ok(/yine sen/.test(R.greet2) && !/yine sen/.test(R.greet1), 'tanisiklik'); h.ok(R.bark, 'kafa_ustu_balon');
};
