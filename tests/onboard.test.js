// Öğretici: yeni karakterde İlk Adımlar, adımlar sırayla ilerler, ödül verir, geçilebilir; ipucu bir kez çıkar
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(async () => {
    const p = G.p, o = {}; p.ob = { i: 0 }; p.hints = {}; obRender(); o.card = !$('obCard').hidden;
    const g0 = p.gold; G._obM = { x: p.x, y: p.y }; p.x += 300; await new Promise(r => setTimeout(r, 700)); o.move = p.ob.i === 1 && p.gold > g0;
    openNpc(G.npcs.find(n => n.role === 'quest')); o.talk = p.ob.i === 2;
    const q = (G.npcs.find(n => n.role === 'quest').quests || []).find(id => qAvail(id)); if (q) acceptQ(q); o.accept = p.ob.i === 3; closeAll(true);
    openPanel('pMap'); closeAll(true); o.pre = !!(p.ob.pre && p.ob.pre.map);
    obDone('fight'); obDone('bag'); obDone('pot'); obDone('skill'); obDone('turn'); o.done = !!p.ob.done; o.hidden = $('obCard').hidden;
    G.testFast = false; hintOnce('elite'); o.hint = !$('hintCard').hidden; hintClose(); hintOnce('elite'); o.once = $('hintCard').hidden; G.testFast = true;
    return o;
  });
  h.ok(R.card, 'rehber_karti'); h.ok(R.move, 'yuru'); h.ok(R.talk, 'konus'); h.ok(R.accept, 'gorev_al'); h.ok(R.pre, 'onceden_yapilan_adim');
  h.ok(R.done && R.hidden, 'rehber_biter'); h.ok(R.hint && R.once, 'ipucu_bir_kez');
};
