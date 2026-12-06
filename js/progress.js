/* ================= BÖLGE İLERLEYİŞİ =================
   WoW gibi yumuşak geçiş: gri yaratık ve seviyesini geçtiğin görev az tecrübe verir (balance.js),
   bölgenin üst seviyesine yaklaşınca görev veren seni bir sonraki bölgeye yollar. Yeni bölgeye
   girdiğin an görev tamamlanır: bol tecrübe, altın ve bir eşya. */
ZONES.forEach((Zn, zi) => {
  const next = ZONES[zi + 1], qg = Zn.npcs && (Zn.npcs.find(n => n.role === 'quest') || Zn.npcs[0]); if (!next || !qg) return;
  const id = 'q' + zi + '_go';
  addQ(id, { z: zi, npc: qg.id, pre: 0, kind: 'ev', ev: 'go', n: 1, goZ: zi + 1, min: Math.max(1, Zn.lv[1] - 1), lv: Zn.lv[1] + 1, xpf: .6, gf: 2, item: 3,
    t: 'Yeni Ufuklar: ' + next.name,
    tx: Zn.name + ' artık sana dar geliyor. ' + next.name + ' (Sv ' + next.lv[0] + '–' + next.lv[1] + ') yolunu tutan kervanlar orada güçlü birine ihtiyaç duyuyor. Portaldan geç; oraya vardığın an ödülün senin.' });
  qg.quests = (qg.quests || []).concat([id]);
});
{ const _ez = enterZone; enterZone = async function (zi) {
  const r = await _ez.apply(this, arguments); const p = G.p; if (!p || !p.q) return r;
  try {
    for (const id in p.q) { const q = QS[id]; if (q && q.ev === 'go' && q.goZ === G.zi) { p.q[id].n = 1; turnQ(id); banner('Yeni bölge: ' + G.Z.name, 'Önerilen seviye ' + G.Z.lv[0] + '–' + G.Z.lv[1] + ' · burada daha iyi ganimet ve yeni görevler var'); } }
  } catch (e) { console.warn(e); }
  return r;
}; }
// görev izleyicide: hangi portaldan geçileceği
{ const _qe = qEv; qEv = function (k, n) { if (k === 'go') return; return _qe.apply(this, arguments); }; }

// ---- yaratık ipucu: bu yaratıkla ilgili etkin görevler ve tecrübe durumu ----
function foeQuestRows(x) {
  const p = G.p, L = []; if (!p || !p.q) return '';
  const base = x.d && x.d.base;
  for (const id in p.q) {
    const q = QS[id], s = p.q[id]; if (!q) continue;
    const hit = (q.en || []).some(k => k === x.type || k === base);
    if (q.kind === 'kill' && hit) L.push([q.t, Math.min(s.n, q.n) + '/' + q.n]);
    else if (q.kind === 'col' && hit) L.push([q.mat, Math.min(p.mats[q.mat] || 0, q.n) + '/' + q.n]);
    else if (q.kind === 'ev' && q.z === G.zi && ((q.ev === 'elite' && x.elite) || (q.ev === 'night' && x.night))) L.push([q.t, Math.min(s.n, q.n) + '/' + q.n]);
  }
  let h = L.map(([n, v]) => '<div class=trow><span style="color:#ffe27a">! ' + esc(n) + '</span><b style="color:#ffe27a">' + v + '</b></div>').join('');
  if (x.lvl <= grayLv(p.lvl) && !x.boss) h += '<div class=trow><span style="color:#9a9a9a">Tecrübe vermez</span><b style="color:#9a9a9a">çok düşük seviye</b></div>';
  return h;
}
{ const _mt = mapTipHTML; mapTipHTML = function (o) { let h = _mt.apply(this, arguments); try { if (o && o.t === 'e') { const r = foeQuestRows(o.o); if (r) h = h.replace('<p class=mt>Tıkla', r + '<p class=mt>Tıkla'); } } catch (e) {} return h; }; }

// ---- yaratık rehberi: tıklayınca ayrıntılı kart (yetenekler, zayıflık, mekanik, ganimet, nerede yaşar) ----
function besDropInfo(k) {
  const d = EN[k], t = d.wb ? 'wb' : d.boss ? 'boss' : d.fb ? 'fb' : d.rare ? 'rare' : d.evt ? 'gob' : d.mimic ? 'mimic' : 'norm';
  const ch = { wb: 'her zaman 2 eşya (biri imza eşyası)', boss: 'her zaman 2 eşya, %50 üçüncü' + (d.sig ? ' · imza eşyası' : ''), fb: 'her zaman 1 eşya, %40 ikinci', rare: 'her zaman 1 eşya, %25 ikinci', gob: 'her zaman 1 eşya', mimic: 'her zaman 1 eşya', norm: '%6 eşya (elit: %30)' }[t];
  const T = DROPT[t], rs = T.map((w, i) => [w, i]).filter(x => x[0] > 0).map(([w, i]) => '<span style="color:' + RAR[i].c + '">' + RAR[i].n + ' %' + (w >= 1 ? Math.round(w) : w) + '</span>').join(' · ');
  return { ch, rs };
}
function besCardHTML(k) {
  const d = EN[k], p = G.p, b = p.bes[k] || {}, known = (b.k || 0) >= 1 || b.sc, D = besDropInfo(k);
  const zi = ZONES.findIndex(Z => Z.mons.includes(k) || (Z.rare || []).includes(k) || Z.boss === k || (Z.fbs || []).some(f => f.key === k)), Z = ZONES[zi];
  const hab = zi === G.zi && G.W && G.W.hab ? G.W.hab.filter(h => h.type === k) : [];
  const bar = (n, v, mx) => '<div class="bcd-b"><span>' + n + '</span><i><i style="width:' + Math.min(100, v / mx * 100) + '%"></i></i><b>×' + (+v).toFixed(2) + '</b></div>';
  let h = '<div class="bcd"><button class="xbtn" data-act="bescard:">✕</button><div class="bcd-h"><canvas width="128" height="128" data-bes3="' + k + '"></canvas><div><h4>' + d.n + '</h4><small>' + [ftype({ d }), Z && Z.name, Z && 'Sv ' + (d.boss ? Z.bossLv : Z.lv[0] + '–' + Z.lv[1])].filter(Boolean).join(' · ') + '</small>';
  h += '<p class="bcd-s">' + '★'.repeat(mStars(k)) + '<i>' + '☆'.repeat(3 - mStars(k)) + '</i> · Yenilen: <b>' + (b.k || 0) + '</b></p></div></div>';
  h += '<div class="bcd-g"><section><h5>Güç</h5>' + bar('Can', d.hp || 1, 3) + bar('Saldırı', d.atk || 1, 2) + bar('Savunma', d.def || 1, 2) + '<div class="bcd-b"><span>Hız</span><b>' + (d.spd || 10) + '</b></div></section>';
  h += '<section><h5>Element</h5><div class="bwr"><span>Zayıf</span>' + (known ? ((d.weak || []).map(e => pxi(e) + ' ' + elName(e)).join(' ') || '—') : '? (bir kez yen)') + '</div><div class="bwr"><span>Dirençli</span>' + (known ? ((d.res || []).map(e => pxi(e) + ' ' + elName(e)).join(' ') || '—') : '?') + '</div></section></div>';
  h += '<h5>Yetenekler</h5><div class="bcd-a">' + (known ? (d.a || []).filter(a => a && a.n).map(a => '<span><b>' + a.n + '</b>' + (a.pow ? ' güç ' + a.pow : '') + (a.el && a.el !== 'phys' ? ' · ' + elName(a.el) : '') + (a.st ? ' · ' + a.st.map(x => (ST[x[0]] || {}).n || x[0]).join(', ') : '') + (a.charge ? ' · güç toplar' : '') + '</span>').join('') : '<small class="mt">Yeteneklerini görmek için bir kez yen.</small>') + '</div>';
  const M = (d.mech || []).concat(Object.keys(MECH).filter(m => m.startsWith('b_' + k + '_')));
  if (M.length) h += '<h5>Mekanikler</h5><div class="bcd-a">' + M.filter(m => MECH[m]).map(m => '<span><b style="color:' + MECH[m].c + '">' + MECH[m].ic + ' ' + MECH[m].n + '</b> ' + MECH[m].d + '</span>').join('') + '</div>';
  h += '<h5>Ganimet</h5><div class="bcd-a">' + (d.mat ? '<span>' + icoHTML(matIcon(d.mat[0]), 20) + ' <b>' + d.mat[0] + '</b> · %' + Math.round((d.mat[1] || .5) * 100) + ' şans' + (matUse(d.mat[0]) ? ' · <i style="color:#9ad0ff;font-style:normal">' + matUse(d.mat[0]) + '</i>' : '') + '</span>' : '') + '<span><b>Eşya</b> ' + D.ch + '</span><span>' + D.rs + '</span></div>';
  if (hab.length) h += '<h5>Nerede yaşar</h5><div class="bcd-a">' + hab.map(x => '<span>' + (x.rn || 'Açık arazi') + ' · Sv ' + x.lv[0] + '–' + x.lv[1] + '</span>').join('') + '</div>';
  return h + '</div>';
}
{ const _rb = renderBes; renderBes = function () {
  _rb.apply(this, arguments); const B = $('besBody'); if (!B) return;
  B.querySelectorAll('.bc2').forEach(el => { const cv = el.querySelector('canvas[data-bes2]'); if (cv && !el.classList.contains('unk')) { el.dataset.act = 'bescard:' + cv.dataset.bes2; el.classList.add('click'); } });
  const PB = $('pBes'); PB.querySelectorAll(':scope > .bcd-wrap').forEach(x => x.remove());
  if (G.besCard) { const w = document.createElement('div'); w.className = 'bcd-wrap'; w.innerHTML = besCardHTML(G.besCard); PB.appendChild(w); w.addEventListener('wheel', e => { if (!e.target.closest('.bcd')) e.preventDefault(); }, { passive: false }); w.addEventListener('mousedown', e => { if (e.target === w) { G.besCard = null; renderBes(); } }); paintIcons && paintIcons(w);
    const cv = w.querySelector('canvas[data-bes3]'), d = EN[G.besCard], g = cv.getContext('2d'); monPre(d).then(() => { const s = Math.min(2.4, 110 / Math.max(monH(d, 1), monW(d, 1))); g.clearRect(0, 0, 128, 128); drawMon(g, d, 64, 122, s, -1, { t: 0 }); }).catch(() => {}); }
}; }
{ const _a = act; act = function (a) { const [k, v] = String(a).split(':'); if (k === 'bescard') { G.besCard = v || null; renderBes(); return; } return _a.apply(this, arguments); }; }

// ---- haritada servis NPC'leri: adın altında ne iş yaptığı; ödül panosu (Şeref Nişanı takası) belirgin ----
const NPC_TITLE = { shop: ['Tüccar', '#f1cf62'], smith: ['Demirci', '#ffb070'], craft: ['Zanaatkâr · Meslekler', '#9ad0ff'], bounty: ['Ödül Panosu · Nişan Takası', '#ffa040'], rift: ['Kapı Bekçisi · Zindanlar', '#c9a0ff'], stable: ['Ahır', '#d8c090'], lock: ['Çilingir', '#e0c060'] };
{ const _dn = drawNpcMap; drawNpcMap = function (c, n) {
  const T = NPC_TITLE[n.role];
  if (n.role === 'bounty') { c.save(); c.globalCompositeOperation = 'lighter'; glowXY(c, n.x, n.y - 24, 46 + Math.sin(G.t * 3) * 4, 'rgba(255,150,40,.28)'); c.restore(); }
  _dn.apply(this, arguments);
  if (T) label(c, T[0], n.x, n.y - 45, T[1], 9);
  if (n.role === 'bounty') { const b = Math.sin(G.t * 4) * 2; c.font = 'bold 22px "Cinzel",serif'; c.textAlign = 'center'; c.lineWidth = 4; c.strokeStyle = '#000'; c.strokeText('⚜', n.x + 22, n.y - 72 + b); c.fillStyle = '#ffa040'; c.fillText('⚜', n.x + 22, n.y - 72 + b); }
}; }

// ---- meslek malzemesi kaynakları: hangi yaratık düşürür, hangi meslek kullanır ----
function matSrcList(m) { const L = []; for (const k in EN) { const d = EN[k]; if (d.mat && d.mat[0] === m && !d.boss && !/^dg|^tw_/.test(k)) { const zi = ZONES.findIndex(Z => Z.mons.includes(k)); if (zi >= 0) L.push([d.n.split(',')[0], zi]); } } return L.sort((a, b) => a[1] - b[1]); }
function matSrcTxt(m) { const L = matSrcList(m); if (!L.length) return ''; return 'Düşüren: ' + L.slice(0, 3).map(([n, zi]) => n + ' (' + ZONES[zi].name + ')').join(', ') + (L.length > 3 ? ' +' + (L.length - 3) : ''); }
function matUse(m) { const u = []; if (COOKR.some(R => R[2] && R[2][m])) u.push('Aşçılık'); if (typeof RCP !== 'undefined' && RCP.some(R => R[4] && R[4][m])) u.push('Simya/Zanaat'); if (typeof WOODR !== 'undefined' && JSON.stringify(WOODR).includes('"' + m + '"')) u.push('Marangozluk'); if (typeof MSR !== 'undefined' && Object.values(MSR).some(R => { try { return msMats(R)[m]; } catch (e) { return false; } })) u.push('Demircilik/Mücevhercilik'); return [...new Set(u)].join(', ') ? 'meslek malzemesi: ' + [...new Set(u)].join(', ') : ''; }
