// Rün Gecesi yetenek sayfası: açılma, kaydırma, öğrenme, yuvaya koyma, savaşta 1 tuşu
module.exports = async (page, h) => {
  await h.boot(page);
  await page.evaluate(() => {
    G.p.lvl = 40;
    TREES.warrior[0].nodes = TREES.warrior[0].nodes.length ? TREES.warrior[0].nodes : [
      { id: 'u1', n: 'Deneme Darbesi', kind: 'a', tier: 1, pos: [1, 0], rage: 0, do: [{ t: 'dmg', pow: 1.2 }] },
      ...Array.from({ length: 16 }, (_, i) => ({ id: 'up' + i, n: 'Pasif ' + i, kind: 'p', tier: 1 + (i >> 2), pos: [i % 4, 1 + (i >> 2)], trig: 'hit', do: [{ t: 'rage', n: 1 }] })),
    ];
  });

  // panel_acilir_kayar
  await page.keyboard.press('k');
  await page.waitForTimeout(300);
  h.eq(await page.evaluate(() => { const P = $('pTalents'), B = $('talBody'); return [P.classList.contains('open'), B.scrollHeight > B.clientHeight]; }), [true, true], 'panel_acilir_kayar');

  // ogren_dugmesi: düğümü seç, öğren
  const id = await page.evaluate(() => TREES.warrior[0].nodes.find(n => n.kind === 'a' && !nodeLv(G.p, n.id) && canLearn(G.p, n).ok).id);
  await page.click(`[data-act="tnode:${id}"]`);
  await page.click(`[data-act="tlearn:${id}"]`);
  h.eq(await page.evaluate(i => G.p.tree[i] === 1, id), true, 'ogren_dugmesi');

  // seviye_yukselt_ve_dal: aynı düğme seviyeyi artırır; açılan basamakta dal seçilir ve işaretli görünür
  await page.click(`[data-act="tlearn:${id}"]`);
  h.eq(await page.evaluate(i => nodeLv(G.p, i), id), 2, 'seviye_yukselt');
  const hasTrip = await page.evaluate(i => !!findNode('warrior', i).trip, id);
  if (hasTrip) {
    h.ok(await page.evaluate(i => !!document.querySelector(`[data-act="ttrip:${i}:1:0"]`) && !document.querySelector(`[data-act="ttrip:${i}:2:0"]`), id), 'basamak_kilidi');
    await page.click(`[data-act="ttrip:${id}:0:1"]`);
    h.eq(await page.evaluate(i => [tripPick(G.p, i, 0), !!document.querySelector(`.tl-topt.on[data-act="ttrip:${i}:0:1"]`)], id), [1, true], 'dal_secimi');
  }

  // yuvaya_koy
  await page.click(`[data-act="tslot:0:${id}"]`);
  h.eq(await page.evaluate(() => G.p.loadout[0]), id, 'yuvaya_koy');
  await page.keyboard.press('Escape');

  // tus_1_yetenek_kullanir (Öfke dolu girsin ki yetenek kullanılabilsin)
  await page.evaluate(() => { G.p.rage = 100; });
  await h.battle(page, 'wolf', 2);
  await page.waitForFunction(() => document.querySelector('#cmdbar [data-bact]'), null, { timeout: 5000 });
  await page.waitForTimeout(300);
  h.ok(await page.evaluate(() => !!document.querySelector('#cmdbar [data-key="1"]')), 'savas_cubugu_gorunur');
  const hp0 = await page.evaluate(() => G.bt.foes[0].hp);
  await page.keyboard.press('1');
  await page.waitForTimeout(200);
  await page.waitForFunction(h0 => !G.bt || G.bt.foes[0].hp < h0, hp0, { timeout: 8000 });
};
