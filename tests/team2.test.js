// Yoldaşlar: Sv5'te sunak + 10 kristal, yuva seviyeleri, yeni panel, nadirlik adları
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(async () => {
    const p = G.p, o = {}; p._g5 = 0; p.lvl = 4; p.mats['Yıldız Kristali'] = 0;
    await new Promise(r => setTimeout(r, 1200)); o.before = p.mats['Yıldız Kristali'] || 0;
    p.lvl = 5; await new Promise(r => setTimeout(r, 1300)); o.gift = p.mats['Yıldız Kristali'];
    o.slots = [allySlots({ lvl: 5 }), allySlots({ lvl: 18 }), allySlots({ lvl: 35 })];
    gachaPull(10); G.teamTab = 'col'; openPanel('pTeam'); renderTeam(); o.rows = document.querySelectorAll('#teamBody .tm-row').length; o.det = !!document.querySelector('#teamBody .tm-det h4');
    const id = document.querySelector('#teamBody .tm-row').dataset.act.split(':')[1]; act('team:' + id); o.inTeam = p.team.includes(id);
    G.teamTab = 'pull'; renderTeam(); o.altar = document.querySelectorAll('#teamBody .al-card').length === 10 && /Mitik/.test($('teamBody').textContent);
    closeAll(true); return o;
  });
  h.eq(R.before, 0, 'sv4_hediye_yok'); h.eq(R.gift, 10, 'sv5_on_kristal'); h.eq(R.slots, [1, 2, 3], 'yuva_seviyeleri');
  h.ok(R.rows >= 1 && R.det, 'yeni_panel'); h.ok(R.inTeam, 'takima_al'); h.ok(R.altar, 'sunak_kartlari');
};
