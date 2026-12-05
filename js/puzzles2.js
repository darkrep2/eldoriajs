/* ================= AŞAMA 6: DÜNYA BULMACALARI =================
   - Yeni mühür türü: Terazi Mührü (taşların ağırlığı gizli; tartarak bul, teraziyi dengele)
   - Mühür Defteri (Görev Günlüğü → Mühürler): bölgedeki her mührün türü, zorluğu, yönü ve durumu
   - Bölgenin bütün mühürlerini çözünce bir kerelik Mühür Muhafızı ödülü
   - Mühür Ustalığı: toplam çözülen mühür arttıkça kalıcı küçük bonuslar */
SAVEF.push('pzZone');
PZT.scale = { n: 'Terazi Mührü', d: 'Sol kefede gizli bir ağırlık var. Taşların ağırlığı da gizli. Taşları sağ kefeye koy ya da kaldır; terazinin eğimine bakarak dengeyi bul. Tartım hakkın sınırlı.', c: '#e8c07a' };
PZORDER.splice(5, 0, 'scale');

function scaleGen(S) {
  const d = S.d, n = [5, 6, 6, 7, 8][d - 1]; S.w = []; for (let i = 0; i < n; i++) S.w.push(ri(1, 6 + d * 2));
  const k = Math.min(n - 1, 2 + Math.floor(d / 2)), idx = [...Array(n).keys()].sort(() => Math.random() - .5).slice(0, k);
  S.target = idx.reduce((a, i) => a + S.w[i], 0); S.on = Array(n).fill(0); S.left = [14, 13, 12, 11, 10][d - 1] + k; S.used = 0;
}
const scaleSum = S => S.on.reduce((a, o, i) => a + (o ? S.w[i] : 0), 0);
{ const _op = openPuzzle; openPuzzle = function (pz) {
  if (pz.type !== 'scale') return _op.apply(this, arguments);
  if (G.p.puz && G.p.puz[pz.id]) { toast('Bu mühür zaten çözüldü.'); return; }
  const S = { pz, type: 'scale', d: pz.d, moves: 0 }; scaleGen(S); G.pz = S; openPanel('pPuz'); renderPuzzle(); try { pzBgOn(); } catch (e) {}
}; }
{ const _pa = pzAct; pzAct = function (a) {
  const S = G.pz; if (!S || S.type !== 'scale') return _pa.apply(this, arguments);
  const [k, v] = a.split(':');
  if (k === 'reset') { openPuzzle(S.pz); return; }
  if (k === 'c' && !S.won) { const i = +v; S.on[i] ^= 1; S.used++; S.moves++; blip(420 + S.w[i] * 25);
    if (scaleSum(S) === S.target) return pzWin();
    if (S.used >= S.left) { sfx('miss-2'); toast('Tartım hakkın bitti! Taşlar değişti.'); return openPuzzle(S.pz); } }
  renderPuzzle();
}; }
{ const _rp = renderPuzzle; renderPuzzle = function () {
  const S = G.pz, B = $('puzBody'); if (!S || S.type !== 'scale' || S.won || !B) return _rp.apply(this, arguments);
  const T = PZT.scale, diff = scaleSum(S) - S.target, ang = Math.max(-18, Math.min(18, diff * 2.2));
  $('puzTitle').innerHTML = '<span style="color:' + T.c + '">❖ ' + T.n + '</span> <small class="mt">· zorluk ' + '◆'.repeat(S.d) + '◇'.repeat(5 - S.d) + '</small>';
  const RN = 'ᚠᚢᚦᚨᚱᚲᚷᚹ', tilt = diff === 0 ? 'Denge!' : diff > 0 ? 'Sağ kefe ağır basıyor' : 'Sol kefe ağır basıyor';
  let h = '<p class="mt pzd">' + T.d + '</p><p class="pzst">Kalan tartım: <b>' + (S.left - S.used) + '</b> · <span style="color:' + (Math.abs(diff) <= 2 ? '#9cf0c4' : '#ffd27a') + '">' + tilt + (Math.abs(diff) <= 2 && diff ? ' (çok az)' : '') + '</span></p>';
  h += '<div class="pzscale"><div class="beam" style="transform:rotate(' + ang + 'deg)"><div class="pan l"><span class="w">?</span></div><div class="pan r">' + S.on.map((o, i) => o ? '<i>' + RN[i] + '</i>' : '').join('') + '</div></div><div class="post"></div></div>';
  h += '<div class="pzstones">' + S.w.map((w, i) => '<button class="pzstone' + (S.on[i] ? ' on' : '') + '" data-pz="c:' + i + '" style="--sz:' + (1.6 + w * .09) + 'em">' + RN[i] + '</button>').join('') + '</div>';
  h += '<div class="pzfoot"><span class="mt">Hamle: ' + S.moves + '</span><button class="btn sm ghost" data-pz="reset">Yeniden Karıştır</button></div>';
  B.innerHTML = h;
}; }

// ---- Mühür Ustalığı ----
const PZM = [[5, 'Mühür Çırağı', 'mühürlerden +%10 altın', { g: .1 }], [15, 'Mühür Okuyucu', 'mühürlerden +%10 tecrübe', { x: .1 }], [30, 'Mühür Kalfası', '+%10 altın ve +1 Güçlendirme Taşı', { g: .2, s: 1 }], [60, 'Mühür Ustası', 'Şans Tozu her mühürde', { g: .2, s: 1, d: 1 }], [100, 'Kadim Bilge', 'mühürlerden +%25 altın ve tecrübe', { g: .45, x: .35, s: 1, d: 1 }]];
const pzSolved = () => Object.keys(G.p.puz || {}).length;
const pzMast = () => { let m = null; for (const r of PZM) if (pzSolved() >= r[0]) m = r; return m; };
{ const _pr = pzReward; pzReward = function (d) {
  const R = _pr.apply(this, arguments); const m = pzMast(); if (m) { const b = m[3]; if (b.g) R.gold = Math.round(R.gold * (1 + b.g)); if (b.s) R.stone += b.s; if (b.d) R.dust = 1; } return R;
}; }
{ const _ax = addXp; let inPz = 0;
  const _pw = pzWin; pzWin = function () {
    const p = G.p, before = pzMast(); inPz = 1; let r; try { r = _pw.apply(this, arguments); } finally { inPz = 0; }
    try { const after = pzMast(); if (after && after !== before) banner('Mühür Ustalığı: ' + after[1], after[2]);
      // bölgenin bütün mühürleri çözüldü mü?
      const W = G.W, all = (W.puz || []).length && W.puz.every(z => p.puz && p.puz[z.id]); p.pzZone = p.pzZone || {};
      if (all && !p.pzZone[G.zi]) { p.pzZone[G.zi] = 1; const g = Math.round((200 + G.Z.lv[1] * 60) * 2), it = genItem(G.Z.lv[1] + 2, G.zi >= 6 ? 4 : 3, undefined, p.cls); p.gold += g; giveItem(it); addMat('Şans Tozu', 2); addMat('Güçlendirme Taşı', 5);
        setTimeout(() => banner('Mühür Muhafızı: ' + G.Z.name, '+' + fmtN(g) + ' altın · ' + it.name + ' · 2 Şans Tozu · 5 Güçlendirme Taşı'), 1600); sfx('fanfare-short'); saveGame(); }
    } catch (e) { console.warn(e); }
    return r;
  };
  addXp = function (n) { if (inPz) { const m = pzMast(); if (m && m[3].x) n = Math.round(n * (1 + m[3].x)); } return _ax.apply(this, arguments); };
}

// ---- Mühür Defteri ----
function sealBookHTML() {
  const p = G.p, W = G.W, L = W.puz || [], done = L.filter(z => p.puz && p.puz[z.id]).length, m = pzMast(), nx = PZM.find(r => pzSolved() < r[0]);
  let h = '<div class="sealhead"><div><b>' + G.Z.name + '</b> · ' + done + ' / ' + L.length + ' mühür' + (p.pzZone && p.pzZone[G.zi] ? ' · <span class="ok">Muhafız ödülü alındı</span>' : ' · hepsini çöz: <span class="gold">Mühür Muhafızı ödülü</span>') + '</div>';
  h += '<div class="mt">Ustalık: <b>' + (m ? m[1] : 'Yok') + '</b> (' + pzSolved() + ' mühür)' + (nx ? ' · sıradaki: ' + nx[1] + ' (' + nx[0] + ') ' + nx[2] : '') + '</div></div><div class="seallist">';
  for (const z of L) { const T = PZT[z.type] || { n: z.type, c: '#ccc' }, ok = p.puz && p.puz[z.id];
    h += '<div class="sealrow' + (ok ? ' done' : '') + '"><i style="background:' + T.c + '"></i><b>' + T.n + '</b><small>' + '◆'.repeat(z.d) + '◇'.repeat(5 - z.d) + '</small><span>' + (ok ? 'Çözüldü' : dirTo(p, z) + ' · ' + Math.round(Math.hypot(z.x - p.x, z.y - p.y) / 10) + ' m') + '</span>' + (ok ? '' : '<button class="btn sm ghost" data-act="sealmark:' + z.id + '">İşaretle</button>') + '</div>'; }
  return h + '</div>';
}
{ const _a = act; act = function (a) { const [k, v] = String(a).split(':');
  if (k === 'sealmark') { const z = (G.W.puz || []).find(q => q.id === v); if (z) { G.rumorMark = { x: z.x, y: z.y, n: PZT[z.type].n, t: 600 }; toast('Mühür haritada işaretlendi'); } return; }
  if (k === 'qtab') { G.qTab = v; renderQuest(); return; }
  return _a.apply(this, arguments); }; }
const QTABS = [['q', 'Görevler'], ['story', 'Hikâye'], ['seal', 'Mühür Defteri']];
const QTAB_FN = { seal: () => sealBookHTML(), story: () => typeof storyBookHTML === 'function' ? storyBookHTML() : '' };
{ const _rq = renderQuest; renderQuest = function () {
  const tab = G.qTab || 'q'; const B = $('questBody'); if (!B) return;
  if (tab === 'q') _rq.apply(this, arguments);
  else B.innerHTML = (QTAB_FN[tab] || (() => ''))();
  B.insertAdjacentHTML('afterbegin', '<div class="tabs qtabs">' + QTABS.map(([k, n]) => '<button class="tab' + (tab === k ? ' on' : '') + '" data-act="qtab:' + k + '">' + n + '</button>').join('') + '</div>');
}; }
