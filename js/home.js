/* ================= YERLEŞKE (EV) =================
   Y tuşu / alt menü. Kulübe → Çiftlik Evi → Malikâne → Kale
   - Dinlen: can/mana dolar, dinlenmiş tecrübe havuzu (yaratık tecrübesi +%50, havuz bitene dek); saatte bir
   - Ganimet Duvarı: yendiğin her bölge bossu bir ganimet; her biri +%1 can, +%0.5 saldırı
   - Bahçe: ot ek, gerçek zamanda büyür, hasat et (Bitkicilik tecrübesi)
   - Seferler: takımda olmayan yoldaşlar 1/4/8 saatlik sefere çıkar, ganimetle döner
   - Atölye (Çiftlik Evi+): Meslekler sayfası evden açılır */
SAVEF.push('home');
const HOME_LV = [
  { n: 'Kulübe', d: 'Ormanın kenarında tek odalı bir kulübe.', plots: 2, exp: 1, rest: 1 },
  { n: 'Çiftlik Evi', d: 'Ahırı ve bahçesi olan sağlam bir ev. Atölye açılır.', plots: 4, exp: 2, rest: 1.5, g: 4000, m: { 'Meşe Kütüğü': 20, 'Bakır Cevheri': 15 }, lv: 10 },
  { n: 'Malikâne', d: 'Taş duvarlı, geniş bahçeli bir malikâne.', plots: 6, exp: 3, rest: 2, g: 25000, m: { 'Kara Çam': 30, 'Demir Cevheri': 25, 'Gümüş Huş': 10 }, lv: 25 },
  { n: 'Kale', d: 'Kendi bayrağını dalgalandıran küçük bir kale.', plots: 8, exp: 4, rest: 3, g: 120000, m: { 'Kadim Kök': 30, 'Mithril Cevheri': 30, 'Adamantit Cevheri': 15 }, lv: 45 }
];
const HERBS = [['Gümüşyaprak', 1, 20], ['Kanotu', 8, 40], ['Ay Çiçeği', 18, 60], ['Ejder Otu', 30, 90], ['Ruh Çiçeği', 42, 120]]; // ad, Bitkicilik sv, dakika
const EXPED = [[1, 'Kısa keşif', 60], [4, 'Uzak sefer', 240], [8, 'Büyük sefer', 480]]; // saat, ad, dakika
const REST_CD = 3600e3;
function home() { const p = G.p; if (!p.home) p.home = { lv: 0, plots: [], exp: {}, rest: 0 }; return p.home; }
const homeL = () => HOME_LV[home().lv];
const hmNow = () => Date.now();
const durTxt = ms => { const m = Math.max(0, Math.ceil(ms / 6e4)); return m >= 60 ? Math.floor(m / 60) + ' sa ' + (m % 60 ? m % 60 + ' dk' : '') : m + ' dk'; };

// ---- ganimet duvarı ----
function homeTrophies() { const p = G.p; return Object.keys(p.bossK || {}).filter(zi => ZONES[zi] && ZONES[zi].boss && EN[ZONES[zi].boss]).map(zi => ({ zi: +zi, n: EN[ZONES[zi].boss].n.split(',')[0], z: ZONES[zi].name, k: p.bossK[zi] })); }
{ const _rc = recalc; recalc = function (p) { const r = _rc.apply(this, arguments); try { if (p && p.bossK && G.p === p) { const n = homeTrophies().length; if (n) { const hp = p.maxHp; p.maxHp = Math.round(p.maxHp * (1 + n * .01)); p.atk = Math.round(p.atk * (1 + n * .005)); if (p.hp >= hp) p.hp = p.maxHp; p.hp = Math.min(p.hp, p.maxHp); } } } catch (e) {} return r; }; }

// ---- dinlenme ----
function homeRest() { const p = G.p, H = home(); if (G.bt) return false; const left = H.rest + REST_CD - hmNow(); if (left > 0) { toast('Yeniden dinlenmek için ' + durTxt(left)); return false; }
  H.rest = hmNow(); recalc(p); p.hp = p.maxHp; p.mp = p.maxMp; if (p.dead) p.dead = 0;
  const pool = Math.round(need(p.lvl) * .3 * homeL().rest); p.rested = Math.max(p.rested || 0, pool);
  for (const id in p.allies) { try { const s = allyStats(id, p.lvl); Object.assign(p.allies[id], { hp: s.maxHp, mp: s.maxMp }); } catch (e) {} }
  banner('Dinlendin', 'Can ve mana doldu · ' + fmtN(pool) + ' dinlenmiş tecrübe'); sfx('n/vic', .3); return true; }
SAVEF.push('rested');
{ const _ax = addXp; addXp = function (n) { const p = G.p; if (p && p.rested > 0 && n > 0 && G.bt) { const b = Math.min(Math.round(n * .5), p.rested); p.rested -= b; n += b; } return _ax.call(this, n); }; }

// ---- bahçe ----
function homePlant(i, herb) { const p = G.p, H = home(), L = homeL(); if (i < 0 || i >= L.plots || (H.plots[i] && H.plots[i].h)) return false;
  const R = HERBS.find(x => x[0] === herb); if (!R) return false; if (profGet('herb').lv < R[1]) { toast('Bitkicilik ' + R[1] + ' gerekir'); return false; }
  if ((p.mats[herb] || 0) < 1) { toast('Ekmek için en az 1 ' + herb + ' gerekir'); return false; }
  p.mats[herb]--; H.plots[i] = { h: herb, t: hmNow(), d: R[2] * 6e4 }; return true; }
function homeHarvest(i) { const H = home(), P = H.plots[i]; if (!P || !P.h || hmNow() - P.t < P.d) return 0;
  const n = 3 + Math.floor(Math.random() * 3) + home().lv; addMat(P.h, n); profXp('herb', 6 + HERBS.findIndex(x => x[0] === P.h) * 4, PROFN.herb); H.plots[i] = null; dailyAdd('gather', 1); return n; }

// ---- seferler ----
const expBusy = id => { const E = home().exp[id]; return !!E; };
function homeSend(id, k) { const p = G.p, H = home(), R = EXPED[k]; if (!R || !p.allies[id] || p.team.includes(id) || expBusy(id)) return false;
  if (Object.keys(H.exp).length >= homeL().exp) { toast('Sefer yuvaların dolu'); return false; }
  H.exp[id] = { k, t: hmNow(), d: R[2] * 6e4 }; return true; }
function homeLoot(id, k) { const p = G.p, h = EXPED[k][0], rar = (ALLY[id] && ALLY[id].rar) || 3, o = { g: Math.round((40 + p.lvl * 12) * h * (1 + (rar - 3) * .15)), m: [] };
  const tier = Math.min(4, Math.floor((p.lvl - 1) / 12)), pool = ['ore', 'herb', 'wood'];
  for (let i = 0; i < h; i++) { const K = NODEK[pick(pool)]; o.m.push([K.mats[Math.max(0, tier - (Math.random() < .5 ? 1 : 0))], 2 + Math.floor(Math.random() * 3)]); }
  if (h >= 4) o.m.push(['Güçlendirme Taşı', h / 2]); if (h >= 8 && Math.random() < .35) o.kr = 1; return o; }
function homeCollect(id) { const H = home(), E = H.exp[id]; if (!E || hmNow() - E.t < E.d) return null; const L = homeLoot(id, E.k); delete H.exp[id];
  G.p.gold += L.g; for (const [m, c] of L.m) addMat(m, c); if (L.kr) gGrant(1, 'sefer');
  const s = '+' + fmtN(L.g) + ' altın · ' + L.m.map(([m, c]) => c + ' ' + m).join(' · ') + (L.kr ? ' · 1 Yıldız Kristali' : ''); banner(ALLY[id].n.split(' ')[0] + ' seferden döndü', s); return L; }
{ const _a = act; act = function (a) { const [k, v] = String(a).split(':'); if (k === 'team' && v && G.p && expBusy(v) && !G.p.team.includes(v)) { toast(ALLY[v].n.split(' ')[0] + ' şu an seferde'); return; } return _a.apply(this, arguments); }; }

// ---- yükseltme ----
function homeUpCost() { return HOME_LV[home().lv + 1] || null; }
function homeCanUp() { const p = G.p, N = homeUpCost(); if (!N) return false; return p.lvl >= N.lv && p.gold >= N.g && Object.entries(N.m).every(([m, c]) => (p.mats[m] || 0) >= c); }
function homeUpgrade() { const p = G.p, N = homeUpCost(); if (!N || !homeCanUp()) return false; p.gold -= N.g; for (const [m, c] of Object.entries(N.m)) p.mats[m] -= c; home().lv++;
  banner('Yerleşke büyüdü', N.n + ' — ' + N.plots + ' bahçe parseli, ' + N.exp + ' sefer yuvası'); sfx('fanfare-short', .5); return true; }

// ---- panel ----
function homeHTML() { const p = G.p, H = home(), L = homeL(), N = homeUpCost(), t = hmNow();
  let h = '<header class="hm-top"><div><h3>' + L.n + '</h3><p>' + L.d + '</p></div><div class="hm-lv">' + HOME_LV.map((x, i) => '<i class="' + (i <= H.lv ? 'on' : '') + '" title="' + x.n + '"></i>').join('') + '</div></header><div class="hm-grid">';
  // dinlen
  const rl = H.rest + REST_CD - t;
  h += '<section class="hm-card hm-rest"><h4>Ocak başı</h4><p>Dinlenince can ve mana dolar, yoldaşlar iyileşir ve bir sonraki yaratık savaşlarında +%50 tecrübe kazandıran bir havuz birikir.</p>' + (p.rested > 0 ? '<p class="hm-pool">Dinlenmiş tecrübe: <b>' + fmtN(p.rested) + '</b></p>' : '') + '<button class="btn gold" data-act="hrest"' + (rl > 0 ? ' disabled' : '') + '>' + (rl > 0 ? 'Dinlenmiş · ' + durTxt(rl) : 'Dinlen') + '</button></section>';
  // ganimet
  const T = homeTrophies();
  h += '<section class="hm-card hm-troph"><h4>Ganimet Duvarı <small>' + T.length + ' / ' + ZONES.length + '</small></h4>' + (T.length ? '<div class="hm-tr">' + T.map(x => '<div><b>' + esc(x.n) + '</b><small>' + x.z + ' · ' + x.k + ' kez</small></div>').join('') + '</div>' : '<p class="mt">Bölge bosslarını yendikçe başları buraya asılır.</p>') + '<p class="hm-bon">Duvarın gücü: +%' + T.length + ' can, +%' + (T.length * .5) + ' saldırı</p></section>';
  // bahçe
  const herbsOk = HERBS.filter(x => profGet('herb').lv >= x[1]);
  h += '<section class="hm-card hm-gar"><h4>Bahçe <small>Bitkicilik ' + profGet('herb').lv + '</small></h4><div class="hm-plots">';
  for (let i = 0; i < HOME_LV[3].plots; i++) { const P = H.plots[i];
    if (i >= L.plots) { h += '<div class="hm-plot lk"><small>' + HOME_LV.find(x => x.plots > i).n + '</small></div>'; continue; }
    if (P && P.h) { const k = Math.min(1, (t - P.t) / P.d), rd = k >= 1; h += '<div class="hm-plot ' + (rd ? 'rd' : 'gr') + '"><b>' + P.h + '</b><i class="hm-bar"><i style="width:' + (k * 100) + '%"></i></i>' + (rd ? '<button class="btn sm gold" data-act="hharv:' + i + '">Hasat</button>' : '<small>' + durTxt(P.d - (t - P.t)) + '</small>') + '</div>'; }
    else h += '<div class="hm-plot em"><small>Boş parsel</small><div class="hm-seeds">' + herbsOk.map(x => '<button class="btn sm" data-act="hplant:' + i + ':' + x[0] + '"' + ((p.mats[x[0]] || 0) < 1 ? ' disabled' : '') + ' title="' + x[2] + ' dk · elinde ' + (p.mats[x[0]] || 0) + '">' + x[0] + '</button>').join('') + '</div></div>';
  }
  h += '</div><p class="mt small">Ekmek için o ottan 1 tane gerekir; hasatta 3-5 (+ev seviyesi) tane alırsın.</p></section>';
  // seferler
  const ex = Object.keys(H.exp), idle = Object.keys(p.allies).filter(id => !p.team.includes(id) && !H.exp[id]);
  h += '<section class="hm-card hm-exp"><h4>Seferler <small>' + ex.length + ' / ' + L.exp + ' yuva</small></h4>';
  for (const id of ex) { const E = H.exp[id], k = Math.min(1, (t - E.t) / E.d), rd = k >= 1; h += '<div class="hm-ex"><b>' + esc(ALLY[id].n) + '</b><small>' + EXPED[E.k][1] + '</small><i class="hm-bar"><i style="width:' + (k * 100) + '%"></i></i>' + (rd ? '<button class="btn sm gold" data-act="hcoll:' + id + '">Ganimeti al</button>' : '<small>' + durTxt(E.d - (t - E.t)) + '</small>') + '</div>'; }
  if (ex.length < L.exp) { if (!idle.length) h += '<p class="mt">' + (Object.keys(p.allies).length ? 'Takımda olmayan yoldaşlar sefere çıkabilir.' : 'Yoldaş kazandığında onları sefere gönderebilirsin.') + '</p>';
    else h += '<div class="hm-send">' + idle.slice(0, 6).map(id => '<div><b>' + esc(ALLY[id].n.split(' ')[0]) + '</b>' + EXPED.map((R, k) => '<button class="btn sm" data-act="hsend:' + id + ':' + k + '">' + R[0] + ' sa</button>').join('') + '</div>').join('') + '</div>'; }
  h += '</section>';
  // atölye + yükseltme
  h += '<section class="hm-card hm-up"><h4>Atölye</h4>' + (H.lv >= 1 ? '<p>Tezgâhın, örsün ve simya masan burada.</p><button class="btn" data-act="hprof">Meslekleri aç</button>' : '<p class="mt">Çiftlik Evi\'nde açılır.</p>');
  if (N) { h += '<h4>Sonraki: ' + N.n + '</h4><p>' + N.d + '</p><ul class="hm-cost"><li class="' + (p.lvl >= N.lv ? 'ok' : '') + '">Sv ' + N.lv + '</li><li class="' + (p.gold >= N.g ? 'ok' : '') + '">' + fmtN(N.g) + ' altın</li>' + Object.entries(N.m).map(([m, c]) => '<li class="' + ((p.mats[m] || 0) >= c ? 'ok' : '') + '">' + (p.mats[m] || 0) + ' / ' + c + ' ' + m + '</li>').join('') + '</ul><button class="btn gold" data-act="hup"' + (homeCanUp() ? '' : ' disabled') + '>Yükselt</button>'; }
  else h += '<p class="hm-bon">Yerleşken en yüksek seviyede.</p>';
  h += '</section></div>';
  return h;
}
function renderHome() { const B = $('homeBody'); if (B && G.p) B.innerHTML = homeHTML(); }
{ const ui = $('ui'); if (ui && !$('pHome')) { const d = document.createElement('div'); d.id = 'pHome'; d.className = 'panel'; d.innerHTML = '<button class="xbtn" data-act="close:pHome">✕</button><div id="homeBody"></div>'; ui.appendChild(d); } if (!PANELS.includes('pHome')) PANELS.push('pHome'); }
{ const _op = openPanel; openPanel = function (id) { const r = _op.apply(this, arguments); if (id === 'pHome') renderHome(); return r; }; }
setInterval(() => { try { if ($('pHome') && $('pHome').classList.contains('open')) renderHome(); } catch (e) {} }, 1000);
{ const _a = act; act = function (a) { const [k, v, v2] = String(a).split(':'); const p = G.p; if (!p) return _a.apply(this, arguments);
  if (k === 'home') { togglePanel('pHome'); return; }
  if (k === 'hrest') { homeRest(); saveGame(); renderHome(); return; }
  if (k === 'hplant') { if (homePlant(+v, v2)) { sfx('k2:coin', .3); saveGame(); } renderHome(); return; }
  if (k === 'hharv') { const n = homeHarvest(+v); if (n) { toast('+' + n + ' ' + 'ot hasat edildi'); saveGame(); } renderHome(); return; }
  if (k === 'hsend') { if (homeSend(v, +v2)) { toast(ALLY[v].n.split(' ')[0] + ' sefere çıktı'); saveGame(); } renderHome(); return; }
  if (k === 'hcoll') { if (homeCollect(v)) saveGame(); renderHome(); return; }
  if (k === 'hup') { if (homeUpgrade()) { recalc(p); saveGame(); } renderHome(); return; }
  if (k === 'hprof') { if (home().lv >= 1) openPanel('pProf'); return; }
  return _a.apply(this, arguments); }; }
// alt menü + Y kısayolu
{ const i = HUDM3.findIndex(m => m[0] === 'recall'); if (!HUDM3.some(m => m[0] === 'home')) HUDM3.splice(i, 0, ['home', 'Yerleşke', 'Y', 'mat_leaf']); }
addEventListener('keydown', e => { if (G.scene !== 'play' || !G.p || e.repeat || G.bt || DG) return; const t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return; if (e.key.toLowerCase() === 'y') togglePanel('pHome'); });
setInterval(() => { try { const b = document.querySelector('#bar .mb3[data-act="home"]'); if (b) b.classList.toggle('on', $('pHome').classList.contains('open')); } catch (e) {} }, 300);
