// Meslek NPC'si: önceki sekme "Nasıl toplanır" kalmışken üretim mesleğiyle açılınca sayfa boş kalmaz, hata fırlatmaz
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(() => {
    const n = G.npcs.find(x => x.role === 'craft'), o = [];
    for (const sel of ['smith', 'jewel', 'alch', 'cook', 'wood', 'ore', 'fish']) for (const tab of ['info', 'make', 'rcp', 'ord', 'spec']) {
      G.msSel = sel; G.msTab = tab; let ok = true; try { openNpc(n); } catch (e) { ok = false; } o.push(ok && $('profBody').innerText.length > 200); closeAll(true); }
    return o.every(Boolean);
  });
  h.ok(R, 'meslek_sayfasi_her_durumda_dolu');
};
