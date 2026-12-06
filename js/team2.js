/* ================= YOLDAŞLAR: yeni panel, nadirlik hissi, ilerleyiş =================
   - İlk yoldaş Sv 5'te (Yıldız Sunağı açılır, 10 Yıldız Kristali hediye)
   - Takım yuvaları: Sv 5 → 1, Sv 18 → 2, Sv 35 → 3
   - Nadirlikler: 3★ Nadir, 4★ Destansı, 5★ Efsanevi, 6★ Mitik; daha seyrek ve görsel olarak ayırt edilir
   - Kristal kaynakları genişletildi (her 5 seviye, hikâye bölümleri, mühür muhafızı, kahramanlık zindanı)
   - Panel: solda diziliş + liste, sağda seçili yoldaşın ayrıntısı; sunakta kartlar tek tek açılır */
SAVEF.push('_g5', 'gGot');
const RNAME = { 3: 'Nadir', 4: 'Destansı', 5: 'Efsanevi', 6: 'Mitik' };
Object.assign(GSTAR[3], { w: 72 }); Object.assign(GSTAR[4], { w: 24 }); Object.assign(GSTAR[5], { w: 3.6 }); Object.assign(GSTAR[6], { w: .4, c: '#ff4d8a' });
const ALLY_SLOT_LV = [5, 18, 35];
allySlots = function (p) { return p.lvl >= 35 ? 3 : p.lvl >= 18 ? 2 : 1; };
gRoll = function (p, guar4) { p.gpity = (p.gpity || 0) + 1; let r;
  if (p.gpity >= 80) r = Math.random() < .1 ? 6 : 5; else { const x = Math.random() * 100; r = x < .4 ? 6 : x < 4 ? 5 : x < 28 ? 4 : 3; }
  if (guar4 && r < 4) r = 4; if (r >= 5) p.gpity = 0; return pick(GPOOL[r]); };

// ---- Sv 5 hediyesi, kristal kaynakları ----
setInterval(() => { try { const p = G.p; if (!p || p._g5 || p.lvl < GLVL || G.bt || G.scene !== 'play') return; p._g5 = 1; gGrant(10, 'Yıldız Sunağı açıldı');
  banner('Yıldız Sunağı açıldı!', '10 Yıldız Kristali hediye · Takım (T) → Yıldız Sunağı'); sfx('fanfare-short', .6); saveGame(); } catch (e) {} }, 1000);
{ const _ax = addXp; addXp = function () { const p = G.p, l0 = p ? p.lvl : 0; const r = _ax.apply(this, arguments);
  try { if (p) for (let l = l0 + 1; l <= p.lvl; l++) { if (l % 5 === 0 && l % 10 !== 0) gGrant(1, 'Seviye ' + l); if (ALLY_SLOT_LV.includes(l) && l > 5) banner('Yeni takım yuvası!', 'Artık savaşa ' + allySlots(p) + ' yoldaş alabilirsin'); } } catch (e) {} return r; }; }
if (typeof storyOutro === 'function') { const _so = storyOutro; storyOutro = function (zi) { const st = G.p.story && G.p.story[zi]; const was = st && st.d; const r = _so.apply(this, arguments); if (!was) gGrant(2, 'hikâye bölümü'); return r; }; }
if (typeof dgBossDown === 'function') { const _bd = dgBossDown; dgBossDown = function (D) { const p = G.p, k = 'h' + D.E.id, first = D.E.hero && !(p.gGot && p.gGot[k]); const r = _bd.apply(this, arguments); if (first) { p.gGot = p.gGot || {}; p.gGot[k] = 1; gGrant(2, 'kahramanlık zindanı'); } return r; }; }

// ---- panel ----
const rBadge = r => '<span class="rbadge r' + r + '">' + RNAME[r] + ' ' + '★'.repeat(r) + '</span>';
function teamListHTML(p) {
  const f = G.teamF || 0, ids = Object.keys(p.allies).filter(id => !f || (ALLY[id].rar || 4) === f).sort((a, b) => (p.team.includes(b) - p.team.includes(a)) || ((ALLY[b].rar || 4) - (ALLY[a].rar || 4)) || ((p.allies[b].asc || 0) - (p.allies[a].asc || 0)));
  let h = '<div class="tm-filter">' + [[0, 'Tümü'], [3, RNAME[3]], [4, RNAME[4]], [5, RNAME[5]], [6, RNAME[6]]].map(([k, n]) => '<button class="tl-tab' + (f === k ? ' on' : '') + (k ? ' r' + k : '') + '" data-act="teamf:' + k + '">' + n + '</button>').join('') + '</div><div class="tm-list">';
  if (!ids.length) h += '<p class="mt tm-empty">' + (Object.keys(p.allies).length ? 'Bu nadirlikte yoldaşın yok.' : 'Henüz yoldaşın yok.') + '</p>';
  for (const id of ids) { const A = ALLY[id], a = p.allies[id], r = A.rar || 4, on = p.team.includes(id), sel = G.teamSel === id;
    h += '<button class="tm-row r' + r + (on ? ' on' : '') + (sel ? ' sel' : '') + '" data-act="tsel:' + id + '"><canvas class="tface" width="64" height="64" data-ally="' + id + '"></canvas><span><b>' + esc(A.n) + '</b><small>' + A.role + (A.el ? ' · ' + GEL[A.el][0] : '') + '</small></span><i class="st">' + '★'.repeat(r) + (a.asc ? '<em>' + '✦'.repeat(a.asc) + '</em>' : '') + '</i>' + (on ? '<u>Takımda</u>' : '') + '</button>'; }
  return h + '</div>';
}
function teamFormHTML(p) {
  const sl = allySlots(p); let h = '<div class="tm-form"><div class="tm-slot hero"><canvas class="tface" width="64" height="64" data-hero="1"></canvas><small>Sen</small></div>';
  for (let i = 0; i < 3; i++) { const id = p.team[i], lv = ALLY_SLOT_LV[i];
    if (i >= sl) h += '<div class="tm-slot lock"><b>🔒</b><small>Sv ' + lv + '</small></div>';
    else if (id) h += '<button class="tm-slot r' + (ALLY[id].rar || 4) + '" data-act="tsel:' + id + '"><canvas class="tface" width="64" height="64" data-ally="' + id + '"></canvas><small>' + esc(ALLY[id].n.split(' ')[0]) + '</small></button>';
    else h += '<div class="tm-slot empty"><b>+</b><small>Boş yuva</small></div>'; }
  return h + '</div>';
}
function teamDetailHTML(p, id) {
  if (!id || !ALLY[id] || !p.allies[id]) return '<div class="tm-det empty"><h4>Yoldaşın yok mu?</h4><p class="mt">' + (p.lvl < GLVL ? 'Yıldız Sunağı Sv ' + GLVL + '\'te açılır; açıldığında 10 Yıldız Kristali hediye edilir.' : 'Yıldız Sunağı\'nda kristallerinle kahraman çağır.') + '</p>' + (p.lvl >= GLVL ? '<button class="tl-learn" data-act="teamtab:pull">★ Yıldız Sunağı</button>' : '') + '</div>';
  const A = ALLY[id], a = p.allies[id], r = A.rar || 4, s = allyStats(id, p.lvl), asc = a.asc || 0, on = p.team.includes(id), c = ascCost(id, asc, p);
  let h = '<div class="tm-det r' + r + '"><div class="tm-hero"><canvas class="tface big" width="128" height="128" data-ally="' + id + '"></canvas><div><h4>' + esc(A.n) + '</h4>' + rBadge(r) + (A.title ? '<p class="tm-title">' + esc(A.title) + '</p>' : '') + '<p class="mt">' + A.role + (A.el ? ' · <span style="color:' + GEL[A.el][1] + '">' + GEL[A.el][0] + '</span>' : '') + '</p></div></div>';
  h += '<div class="tm-stats">' + [['Can', s.maxHp], ['Saldırı', s.atk], ['Savunma', s.def], ['Hız', Math.round(s.spd)]].map(([n, v]) => '<div><span>' + n + '</span><b>' + fmtN(v) + '</b></div>').join('') + '</div>';
  h += '<h5>Yetenekler</h5><div class="tm-sk">' + A.sk.map(k => '<div class="' + (k.lv <= p.lvl ? '' : 'lock') + '"><b>' + k.n + '</b>' + (k.lv > p.lvl ? '<small>Sv ' + k.lv + '</small>' : '') + '<p>' + esc(k.d || '') + '</p></div>').join('') + '</div>';
  if (A.gacha) { h += '<h5>Yükseltme</h5><div class="tm-asc"><div class="dots">' + [...Array(GMAXASC)].map((_, i) => '<i class="' + (i < asc ? 'on' : '') + '">✦</i>').join('') + '</div>';
    h += asc >= GMAXASC ? '<span class="ok">En üst seviye</span>' : '<div class="tm-cp"><i style="width:' + Math.min(100, (a.cp || 0) / c.cp * 100) + '%"></i><span>' + (a.cp || 0) + ' / ' + c.cp + ' kopya</span></div><button class="btn sm" data-act="gasc:' + id + '"' + ((a.cp || 0) < c.cp || p.gold < c.gold ? ' disabled' : '') + '>Yükselt · ' + fmtN(c.gold) + ' altın</button>';
    h += '<p class="mt small">Her ✦ +%7 güç. Kopyalar aynı yoldaş yeniden çağrılınca gelir.</p></div>'; }
  h += '<div class="tm-acts"><button class="tl-learn' + (on ? ' off' : '') + '" data-act="team:' + id + '">' + (on ? 'Takımdan çıkar' : 'Takıma al') + '</button></div></div>';
  return h;
}
function altarHTML(p) {
  const kr = p.mats['Yıldız Kristali'] || 0, gp = gPrice(p), pity = p.gpity || 0;
  if (p.lvl < GLVL) return '<div class="altar lock"><h4>Yıldız Sunağı · Mühürlü</h4><p class="mt">Mühür Sv ' + GLVL + '\'te çözülür ve sana 10 Yıldız Kristali hediye edilir.</p></div>';
  let h = '<div class="altar"><div class="al-h"><div><h4>Yıldız Sunağı</h4><p class="mt">Eldoria\'nın kahramanlarını çağır. Aynı kahraman yeniden gelirse kopyası birikir ve onu yükseltirsin.</p></div><div class="al-cur">' + icoHTML('mat_orb', 26) + '<b>' + kr + '</b><small>Yıldız Kristali</small></div></div>';
  h += '<div class="al-rates">' + [6, 5, 4, 3].map(r => '<div class="r' + r + '"><b>' + RNAME[r] + '</b><span>' + '★'.repeat(r) + '</span><i>%' + GSTAR[r].w + '</i></div>').join('') + '</div>';
  h += '<div class="al-pity"><span>Efsanevi garantisi</span><div><i style="width:' + Math.min(100, pity / 80 * 100) + '%"></i></div><b>' + (80 - pity) + ' çağırma</b></div>';
  h += '<div class="al-btn"><button class="btn" data-act="gpull:1"' + (kr < 1 ? ' disabled' : '') + '>Tek Çağır<br><small>1 kristal</small></button><button class="btn gold" data-act="gpull:10"' + (kr < 10 ? ' disabled' : '') + '>10\'lu Çağır<br><small>10 kristal · en az bir Destansı</small></button><button class="btn" data-act="gpull:g"' + (p.gold < gp ? ' disabled' : '') + '>Altınla Çağır<br><small>' + fmtN(gp) + ' altın</small></button></div>';
  if (G.lastPull) { const best = Math.max(...G.lastPull.map(x => ALLY[x.id].rar)); h += '<div class="al-res best' + best + '">';
    G.lastPull.forEach((x, i) => { const A = ALLY[x.id], r = A.rar; h += '<div class="al-card r' + r + '" style="--d:' + (i * .16) + 's"><div class="alf alb"></div><div class="alf alfr"><canvas class="tface" width="64" height="64" data-ally="' + x.id + '"></canvas><b>' + '★'.repeat(r) + '</b><span>' + esc(A.n) + '</span><small>' + RNAME[r] + '</small><em class="' + x.k + '">' + (x.k === 'new' ? 'YENİ' : x.k === 'max' ? '+kristal' : '+1 kopya') + '</em></div></div>'; });
    h += '</div>'; }
  h += '<p class="mt small">Kristal: her 5 seviye, ilk boss ve saha bossu zaferleri, hikâye bölümleri, kahramanlık zindanları, mühür muhafızı, dünya bossları, günlük görevlerin hepsi, nadir yaratıklar.</p></div>';
  return h;
}
renderTeam = function () {
  const p = G.p, B = $('teamBody'); if (!B) return; const tab = G.teamTab || 'col';
  if (!G.teamSel || !p.allies[G.teamSel]) G.teamSel = p.team[0] || Object.keys(p.allies).sort((a, b) => (ALLY[b].rar || 4) - (ALLY[a].rar || 4))[0] || null;
  let h = '<div class="tabs tm-tabs"><button class="tab' + (tab === 'col' ? ' on' : '') + '" data-act="teamtab:col">Yoldaşlar (' + Object.keys(p.allies).length + ')</button><button class="tab' + (tab === 'pull' ? ' on' : '') + '" data-act="teamtab:pull">★ Yıldız Sunağı</button></div>';
  if (tab === 'pull') h += altarHTML(p);
  else h += '<div class="tm-wrap"><div class="tm-left">' + teamFormHTML(p) + '<p class="tm-sl">Takım ' + p.team.length + ' / ' + allySlots(p) + (allySlots(p) < 3 ? ' · yeni yuva Sv ' + ALLY_SLOT_LV[allySlots(p)] : '') + '</p>' + teamListHTML(p) + '</div><div class="tm-right">' + teamDetailHTML(p, G.teamSel) + '</div></div>';
  B.innerHTML = h; paintFaces(B);
  B.querySelectorAll('canvas[data-hero]').forEach(cv => { try { const g = cv.getContext('2d'), sp = G.p.ch || charSprite(heroLook(G.p)); g.imageSmoothingEnabled = false; g.clearRect(0, 0, 64, 64); drawChar(g, sp, 'walk', 2, 0, 32, 62, .95, {}); } catch (e) {} });
  if (tab === 'pull' && G.lastPull && !G._pullFx) { G._pullFx = 1; const best = Math.max(...G.lastPull.map(x => ALLY[x.id].rar)); if (best >= 5) { const P = $('pTeam'), f = document.createElement('div'); f.className = 'pullflash r' + best; P.appendChild(f); setTimeout(() => f.remove(), 1600); } }
};
{ const _a = act; act = function (a) { const [k, v] = String(a).split(':');
  if (k === 'tsel') { G.teamSel = v; renderTeam(); return; }
  if (k === 'gpull') G._pullFx = 0;
  return _a.apply(this, arguments); }; }
