// Bestiary kartı panelin üstünde (kaydırınca alttaki liste görünmez), malzeme kaynağı; köylü balonu; P kısayolu yok
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(() => {
    const o = {}, p = G.p; const k = 'wolf'; p.bes[k] = { k: 3 };
    openPanel('pBes'); renderBes(); act('bescard:' + k); const w = document.querySelector('#pBes > .bcd-wrap'); o.card = !!w && !document.querySelector('#besBody .bcd-wrap');
    o.src = matSrcTxt('Av Eti').includes('Gri Kurt') && /Aşçılık/.test(matUse('Av Eti')) && w.innerHTML.includes('Av Eti') && meatFor({ d: EN.wolf, lvl: 3 }) === 'Av Eti';
    closeAll(true);
    o.hotkey = !HUDM3.some(m => m[0] === 'prof');
    const f = { k: 'folk', x: p.x, y: p.y, say: 'Merhaba', n: 'Köylü' }; useEvent(f); o.folk = !!(f._bark && f._bark.s === 'Merhaba');
    return o;
  });
  h.ok(R.card, 'kart_panel_ustunde'); h.ok(R.src, 'malzeme_kaynagi'); h.ok(R.hotkey, 'p_kisayolu_yok'); h.ok(R.folk, 'koylu_balonu');
};
