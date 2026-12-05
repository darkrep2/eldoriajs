// Aşama 9: bölüm açılışı (diyalog + seçim), boss sonrası kapanış ve Yemin Parçası, Hikâye sekmesi
module.exports = async (page, h) => {
  await h.boot(page);
  const R = await page.evaluate(async () => {
    const p = G.p, o = {}; G.storyTest = 1; p.story = {}; p.oath = 0; closeAll(true);
    await new Promise(r => setTimeout(r, 3600)); o.open = !!DLG && $('pDlg').classList.contains('open');
    // diyaloğu sonuna kadar geç ve ilk seçeneği seç
    for (let i = 0; i < 10 && DLG; i++) dlgNext(); const b = document.querySelector('#pDlg [data-dlc="0"]'); o.choice = !!b; if (b) b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    o.started = [!!(p.story[0] && p.story[0].s), p.oath];
    // boss düştü say
    const m0 = p.mats['Yemin Parçası'] || 0; storyOutro(0); o.piece = (p.mats['Yemin Parçası'] || 0) - m0; o.pend = typeof G.stPend === 'function';
    await new Promise(r => setTimeout(r, 1500)); o.outro = !!DLG; while (DLG) dlgNext();
    G.qTab = 'story'; openPanel('pQuest'); renderQuest(); o.book = document.querySelectorAll('#questBody .sealrow.story').length; closeAll(true); G.qTab = 'q';
    o.all = STORY.length === ZONES.length;
    return o;
  });
  h.ok(R.open, 'bolum_acilisi'); h.ok(R.choice, 'secenekler'); h.eq(R.started, [true, 1], 'secim_sonucu');
  h.eq(R.piece, 1, 'yemin_parcasi'); h.ok(R.outro, 'kapanis_sahnesi'); h.eq(R.book, 24, 'hikaye_sekmesi'); h.ok(R.all, 'her_bolgeye_bolum');
};
