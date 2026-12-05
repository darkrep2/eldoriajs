// Meslek NPC'si: önceki sekme "Nasıl toplanır" kalmışken üretim mesleğiyle açılınca sayfa boş kalmaz, hata fırlatmaz
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(() => {
    const n = G.npcs.find(x => x.role === 'craft'), o = [];
    for (const sel of ['smith', 'jewel', 'alch', 'cook', 'wood', 'ore', 'fish']) for (const tab of ['info', 'make', 'rcp', 'ord', 'spec']) {
      G.msSel = sel; G.msTab = tab; $('profBody').innerHTML = ''; let ok = true; try { openNpc(n); } catch (e) { ok = false; } o.push(ok && $('profBody').innerText.length > 200); closeAll(true); }
    return o.every(Boolean);
  });
  h.ok(R, 'meslek_sayfasi_her_durumda_dolu');
  const S = await page.evaluate(() => {
    const p = G.p, k = Object.keys(SETS)[0], it = genItem(20, 3, 'helm', p.cls, { set: k }); it.set = k; p.eq.helm = it; recalc(p);
    const n = G.npcs.find(x => x.role === 'craft'); G.msSel = 'smith'; G.msTab = 'make'; $('profBody').innerHTML = ''; let ok = true; try { openNpc(n); } catch (e) { ok = false; }
    const full = $('profBody').innerText.length > 200; closeAll(true);
    profGet('smith').lv = 10; for (const m in msMats(MSR.g1_chest)) p.mats[m] = 99; p.gold = 1e5; msMake(MSR.g1_chest); const c = p.bag[p.bag.length - 1]; let tip = ''; try { tip = itemTipHTML(c); } catch (e) { tip = 'ERR'; }
    return [ok && full, Number.isFinite(p.atk), tip !== 'ERR'];
  });
  h.eq(S, [true, true, true], 'eski_set_esyasi_ile');
};
