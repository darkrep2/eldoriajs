/* ================= ZİNDAN GÜNCELLEMESİ =================
   - Zindan Kapısı penceresi: hikâye, önerilen seviye, boss ve mekanikleri, ganimet önizlemesi, rekorlar, zorluk seçimi
   - Kahramanlık zorluğu: normal temizlenince açılır; +4 seviye, hepsi elit, daha iyi ganimet, günde bir
   - Her zindanın adlı bossu (mekanikli) ve II–III. kademede adlı bir Bekçi (mini boss, kendi sandığı)
   - Zindan setleri: boss sandığından her zaman o zindanın setinden bir parça; 2/4/6 parçada güçlü bonus
   - Süre ve rekor; Görev Günlüğü → Zindanlar sekmesi */
SAVEF.push('dgH', 'dgBest');
const DG_BOSSN = ['Morgrath', 'Velkara', 'Skorn', 'İzrael', 'Thrandul', 'Kesra', 'Vaul', 'Nyxara', 'Ghorm', 'Selvane', 'Draegor', 'Ulmira', 'Hask', 'Orvane', 'Zekra', 'Brannoch'];
const DG_BOSST = ['Mahzenin Bekçisi', 'Kemiklerin Fısıltısı', 'Karanlığın Dişi', 'Unutulmuş Lord', 'Taşın Hükümdarı', 'Yeraltı Kasabı', 'Dipsiz Göz', 'Paslı Zincir'];
const DG_MININ = ['Kral Muhafızı Drask', 'Zincirli Vargo', 'Kanlı Ebe Sulla', 'Taşyürek Mott', 'Sessiz Keşiş Ilan', 'Kör Avcı Pirn'];
const DG_LORE = ['Burada bir zamanlar bir tarikat yaşardı; duvarlar hâlâ duaları hatırlıyor.', 'Madenciler çok derine kazdı ve uyuyan bir şeyi uyandırdı.', 'Kayıp kervanların hazinesi bu tünellerde çürüyor.', 'Eski bir kralın mezarı; mühürler kırılınca muhafızları uyandı.', 'Kaçakçıların sığınağıydı; şimdi daha karanlık şeyler barınıyor.', 'Yemin bozulduğu gece duvarlarından kan sızmaya başladı.'];
const dgHash = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 100003; return h; };
const dgBossName = E => DG_BOSSN[dgHash(E.id) % DG_BOSSN.length] + ', ' + DG_BOSST[dgHash(E.id + 'b') % DG_BOSST.length];
const dgMechs = E => { const L = ['shield', 'reflect', 'enrage', 'charger'].filter(k => MECH[k]); const a = L[dgHash(E.id) % L.length], b = L[(dgHash(E.id) + 1 + E.tier) % L.length]; return E.tier >= 1 && a !== b ? [a, b] : [a]; };
const dgSetId = E => 100 + G.zi * 3 + E.tier;
const dgHeroOK = E => !!(G.p.dgDone && G.p.dgDone[E.id]);
const dgHeroLock = E => Math.max(0, ((G.p.dgH || {})[E.id] || 0) - Date.now());
const mmssL = ms => { const s = Math.round(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

// ---- zindan setleri (affix.js bölge setlerinin üstüne) ----
{ const _ds = dsetOf; dsetOf = function (zi) {
  if (zi < 100) return _ds.apply(this, arguments);
  const k = zi - 100, z = Math.floor(k / 3), t = k % 3, base = _ds(z + 7), nm = DGN[(z * 3 + t * 5) % DGN.length];
  return { n: nm + ' Mirası', b: base.b.map(([s, v]) => [s, +(v * (1.3 + t * .15)).toFixed(3)]) };
}; }

// ---- kapı penceresi ----
function dgGateHTML(E) {
  const p = G.p, cd = dgCdLeft(E.id), done = (p.dgDone || {})[E.id] || 0, hok = dgHeroOK(E), hl = dgHeroLock(E), S = dsetOf(dgSetId(E)), best = p.dgBest || {};
  const bossN = dgBossName(E), mech = dgMechs(E).map(k => MECH[k]), lore = DG_LORE[dgHash(E.id) % DG_LORE.length];
  const lvC = lvlCol(E.lv);
  let h = '<div class="dgg"><div class="dgg-h"><h3>⛫ ' + esc(E.name) + ' ' + DGROMAN[E.tier] + '</h3><button class="xbtn" data-act="dggate:x">✕</button></div>';
  h += '<p class="dgg-lore">' + lore + '</p><div class="dgg-g"><section><h5>Bilgi</h5><div class="dgg-r"><span>Önerilen seviye</span><b style="color:' + lvC + '">' + E.lv + '</b></div><div class="dgg-r"><span>Oda</span><b>' + [6, 8, 10][E.tier] + '</b></div><div class="dgg-r"><span>Temizlendi</span><b>' + done + ' kez</b></div>' +
    '<div class="dgg-r"><span>Rekor</span><b>' + (best[E.id] ? mmssL(best[E.id]) : '—') + (best[E.id + 'H'] ? ' · K ' + mmssL(best[E.id + 'H']) : '') + '</b></div></section>';
  h += '<section><h5>Zindan Efendisi</h5><p class="dgg-boss">☠ ' + esc(bossN) + '</p>' + mech.map(M => '<p class="dgg-m"><b style="color:' + M.c + '">' + M.ic + ' ' + M.n + '</b> ' + M.d + '</p>').join('') + (E.tier >= 1 ? '<p class="dgg-m"><b style="color:#ffb070">⚔ Bekçi</b> Yolun ortasında adlı bir muhafız bekler; kendi sandığı vardır.</p>' : '') + '</section></div>';
  h += '<section class="dgg-loot"><h5>Ganimet</h5><p>Boss sandığı: <span style="color:' + RAR[3].c + '">Destansı</span> eşya, mücevher, Şeref Nişanı ve her zaman <b style="color:#3ff0c8">' + esc(S.n) + '</b> setinden bir parça.</p><p class="mt">' + S.b.map((b, i) => [2, 4, 6][i] + ' parça: ' + dsetTxt(b)).join(' · ') + '</p></section>';
  h += '<div class="dgg-btn">' + (cd ? '<button class="btn" disabled>Mühürlü · ' + Math.ceil(cd / 60000) + ' dk</button>' : '<button class="btn gold" data-act="dggo:n">Normal</button>') +
    (!hok ? '<button class="btn" disabled title="Önce normali temizle">Kahramanlık 🔒</button>' : hl ? '<button class="btn" disabled>Kahramanlık · ' + Math.ceil(hl / 3600000) + ' sa</button>' : '<button class="btn red" data-act="dggo:h">Kahramanlık (Sv ' + (E.lv + 4) + ')</button>') + '</div>';
  h += '<p class="mt small">Kahramanlık: bütün yaratıklar elit, boss daha güçlü; ödül en az Destansı, iki set parçası ve daha çok Şeref Nişanı. Günde bir kez.</p></div>';
  return h;
}
function dgGateOpen(E) { let P = $('pDgGate'); if (!P) { P = document.createElement('div'); P.id = 'pDgGate'; P.className = 'panel'; $('ui').appendChild(P); } G.dgGateE = E; P.innerHTML = dgGateHTML(E); P.classList.add('open'); paintIcons && paintIcons(P); }
function dgGateClose() { const P = $('pDgGate'); if (P) P.classList.remove('open'); G.dgGateE = null; }
{ const _ca = closeAll; closeAll = function () { dgGateClose(); return _ca.apply(this, arguments); }; }
{ const _ue = useEvent; useEvent = function (ev) {
  if (ev && ev.k === 'dgent') { dgGateOpen(ev); return; }
  return _ue.apply(this, arguments);
}; }
{ const _a = act; act = function (a) { const [k, v] = String(a).split(':');
  if (k === 'dggate') { dgGateClose(); return; }
  if (k === 'dggo') { const E = G.dgGateE; if (!E) return; if (v === 'h' && (!dgHeroOK(E) || dgHeroLock(E))) return; if (v === 'n' && dgCdLeft(E.id)) { toast('Giriş mühürlü.'); return; } dgGateClose(); G.dgMode = v; dgEnter(E); return; }
  return _a.apply(this, arguments); }; }

// ---- giriş: zorluk, adlı boss, bekçi ----
{ const _de = dgEnter; dgEnter = function (E) {
  if (G.dgMode === 'h') E = Object.assign({}, E, { lv: Math.min(100, E.lv + 4), hero: 1 });
  G.dgMode = null; try { hideTip(); if (G.mouse) G.mouse.over = null; } catch (e) {} const r = _de.call(this, E);
  try { if (DG) { DG.t0 = performance.now(); if (E.hero) { $('dgname').textContent += ' · Kahramanlık'; banner('⛫ ' + E.name + ' · Kahramanlık', 'Bütün yaratıklar elit'); } } } catch (e) {}
  return r;
}; }
{ const _gen = dgGen; dgGen = function (E, att) {
  const D = _gen.apply(this, arguments); if (!D) return D;
  try {
    const bm = D.mons.find(m => m.boss); if (bm) { const bk = bm.type; EN[bk] = Object.assign({}, EN[bk], { n: dgBossName(E), mech: dgMechs(E), hp: EN[bk].hp * (E.hero ? 1.3 : 1) }); }
    if (E.hero) for (const m of D.mons) for (const x of m.list) x.elite = !m.boss;
    if (E.tier >= 1) { const rs = D.rooms.filter(r => r.type === 'mon'), r = rs[Math.floor(rs.length / 2)], g = r && D.mons.find(m => m.room === r.i && !m.boss);
      if (g) { const base = g.list[0].type, mk = 'dgm_' + E.id; EN[mk] = Object.assign({}, EN[base], { n: DG_MININ[dgHash(E.id) % DG_MININ.length] + ', Bekçi', sc: (EN[base].sc || 1) * 1.2, hp: (EN[base].hp || 1) * 2.2, atk: (EN[base].atk || 1) * 1.15, xp: (EN[base].xp || 1) * 3, mech: [dgMechs(E)[0]] });
        g.list[0] = { type: mk, lvl: E.lv + 1, elite: false }; g.type = mk; g.mini = 1; } }
  } catch (e) { console.warn(e); }
  return D;
}; }
// bekçi düşünce sandık bırakır
{ const _eb = endBattle; endBattle = async function (r) {
  const D = typeof DG !== 'undefined' ? DG : null, m = D && D.fight;
  const res = await _eb.apply(this, arguments);
  try { if (D && m && m.mini && r === 'win') { const tx = Math.floor(m.x / DGT), ty = Math.floor(m.y / DGT); D.objs.push({ k: 'chest', solid: 1, tx, ty, x: (tx + .5) * DGT, y: (ty + .5) * DGT, room: m.room, rar: D.E.hero ? 3 : 2 + (Math.random() < .4 ? 1 : 0) }); feed('<b style="color:#ffb070">⚔ Bekçi düştü:</b> yerinde bir sandık kaldı.', 1); } } catch (e) { console.warn(e); }
  return res;
}; }
// boss: set parçası, kahramanlık ödülü, süre
{ const _bd = dgBossDown; dgBossDown = function (D) {
  const r = _bd.apply(this, arguments);
  try { const p = G.p, E = D.E, lv = E.lv, n = E.hero ? 2 : 1;
    for (let i = 0; i < n; i++) { const it = genItem(lv + 1, E.hero ? rollW([0, 0, 0, 55, 38, 7]) : rollW([0, 0, 50, 40, 10, 0]), undefined, p.cls); delete it.set; makeDset(it, dgSetId(E)); giveItem(it); D.got.items.push(it); feed('<b style="color:#3ff0c8">⬢ Zindan seti:</b> <span style="color:' + RAR[it.rar].c + '">' + esc(it.name) + '</span>', 1); }
    if (E.hero) { p.dgH = p.dgH || {}; p.dgH[E.id] = Date.now() + 20 * 3600 * 1000; addMat('Şeref Nişanı', 6 + E.tier * 3); addMat('Şans Tozu', 1); }
    const tm = performance.now() - (D.t0 || performance.now()), key = E.id + (E.hero ? 'H' : ''); p.dgBest = p.dgBest || {};
    if (!p.dgBest[key] || tm < p.dgBest[key]) { const old = p.dgBest[key]; p.dgBest[key] = Math.round(tm); if (old) banner('Yeni rekor: ' + mmssL(tm), E.name + (E.hero ? ' · Kahramanlık' : '')); }
    saveGame();
  } catch (e) { console.warn(e); }
  return r;
}; }

// ---- Görev Günlüğü → Zindanlar ----
function dgBookHTML() {
  const p = G.p, L = (G._dgL && G._dgL.zi === G.zi) ? G._dgL.L : dgEntrances(), best = p.dgBest || {};
  let h = '<div class="sealhead"><div><b>' + G.Z.name + ' zindanları</b> · toplam temizlik ' + Object.values(p.dgDone || {}).reduce((a, b) => a + b, 0) + '</div><div class="mt">Girişe yaklaşıp tıkla: kapı penceresinde zorluk seçilir. Kahramanlık normal temizlenince açılır.</div></div><div class="seallist">';
  for (const E of L) { const d = (p.dgDone || {})[E.id] || 0, hl = dgHeroLock(E);
    h += '<div class="sealrow' + (d ? ' done' : '') + '"><i style="background:' + (d ? '#9cf0c4' : '#ffb070') + '"></i><b>⛫ ' + esc(E.name) + ' ' + DGROMAN[E.tier] + '</b><small style="color:' + lvlCol(E.lv) + '">Sv ' + E.lv + '</small><span>' + (d ? d + ' kez · rekor ' + (best[E.id] ? mmssL(best[E.id]) : '—') + (hl ? ' · K: ' + Math.ceil(hl / 3600000) + ' sa' : dgHeroOK(E) ? ' · K açık' : '') : dirTo(p, E) + ' · ' + Math.round(Math.hypot(E.x - p.x, E.y - p.y) / 10) + ' m') + '</span><button class="btn sm ghost" data-act="dgmark:' + E.id + '">İşaretle</button></div>'; }
  return h + '</div>';
}
QTABS.push(['dg', 'Zindanlar']); QTAB_FN.dg = dgBookHTML;
{ const _a = act; act = function (a) { const [k, v] = String(a).split(':'); if (k === 'dgmark') { const E = ((G._dgL && G._dgL.L) || []).find(x => x.id === v); if (E) { G.rumorMark = { x: E.x, y: E.y, n: E.name, t: 900 }; toast('Zindan girişi haritada işaretlendi'); } return; } return _a.apply(this, arguments); }; }
