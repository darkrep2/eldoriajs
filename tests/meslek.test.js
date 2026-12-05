// Meslekler: set üretimi ve set bonusu, yemek etkisi, sipariş teslimi, uzmanlık, tarif rengi
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(() => {
    const p = G.p, o = {}; p.lvl = 14; recalc(p); p.gold = 99999; p.bag = [];
    for (const m of ['Bakır Cevheri', 'Meşe Kütüğü', 'Gümüşyaprak', 'Kanotu', 'Gölet Sazanı']) p.mats[m] = 200;
    profGet('smith').lv = 12; profGet('jewel').lv = 12; profGet('cook').lv = 5;
    // set: iki parça döküp giy → saldırı artar
    msCraft('g1_weapon', 1); msCraft('g1_chest', 1); const items = p.bag.filter(it => it.set === 1); o.made = [items.length, items.every(it => it.crafted)];
    p.eq = {}; recalc(p); const a0 = p.atk; for (const it of items) p.eq[it.slot] = it; recalc(p);
    const c = msSetCount(p); o.set = c[1]; const a1 = p.atk; p.eq = { weapon: items.find(i => i.slot === 'weapon') }; recalc(p); o.setBonus = a1 > p.atk * 1.03;
    // yemek: pişir, ye, can artar; süre biter ve kalkar
    p.eq = {}; p.food = {}; recalc(p); const R0 = COOKR.find(r => r[0] === 'Avcı Güveci'); p.mats['Av Eti'] = 10; const a2 = p.atk; doCook(R0, .5); o.food = p.food['Avcı Güveci']; eatFood('Avcı Güveci'); o.fed = [!!p.fbuf, p.atk > a2]; p.fbuf = null; recalc(p);
    // tarif rengi: meslek seviyesi tarifin çok üstündeyse tecrübe vermez
    profGet('cook').lv = 30; o.gray = [msColor(MSR.k0), msCraftXp(MSR.k0)]; profGet('cook').lv = 5;
    // uzmanlık: Verimli Döküm malzemeyi %20 azaltır
    const m0 = msMats(MSR.g1_weapon)['Bakır Cevheri']; msData().spec.smith = { 0: 0 }; const m1 = msMats(MSR.g1_weapon)['Bakır Cevheri']; o.save = [m0, m1];
    // sipariş: hazır olanı teslim et → altın
    const L = msOrders(); o.orders = L.length; const i = L.findIndex(x => x.mat); if (i >= 0) { p.mats[L[i].mat] = 99; const g0 = p.gold; msDeliver(i); o.deliver = [L[i].done, p.gold > g0]; }
    // sayfa açılır, sekmeler çizilir
    G.msSel = 'smith'; G.msTab = 'make'; openPanel('pProf'); o.page = [!!document.querySelector('#profBody .ms-r'), document.querySelectorAll('#profBody .tl-tab').length];
    closeAll(true); return o;
  });
  h.eq(R.made, [2, true], 'set_uretimi');
  h.eq(R.set, 2, 'set_sayimi'); h.ok(R.setBonus, 'set_bonusu');
  h.eq(R.food, 1, 'yemek_pisirme'); h.eq(R.fed, [true, true], 'yemek_etkisi');
  h.eq(R.gray, ['gray', 0], 'gri_tarif');
  h.ok(R.save[1] < R.save[0], 'uzmanlik_tasarruf');
  h.eq(R.orders, 4, 'siparis_tahtasi'); h.eq(R.deliver, [1, true], 'siparis_teslim');
  h.eq(R.page, [true, 9], 'meslek_sayfasi');
};
