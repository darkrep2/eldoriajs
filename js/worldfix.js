/* ================= DÜNYA DÜZELTMELERİ =================
   - Yaratıklar suya, lava ve çukurlara giremez (uçanlar hariç); yuvası suyun içindeyse en yakın karaya taşınır */
const canSwim = e => !!(e && e.d && (e.d.fly || e.d.swim || /slime|naga|frog|merf|crab|drowned|seaghost|kraken/.test(e.type || '')));
function landNear(x, y) { if (!cellBlocked(x, y)) return [x, y]; for (let r = TS; r < TS * 12; r += TS / 2) for (let a = 0; a < 12; a++) { const nx = x + Math.cos(a / 12 * TAU) * r, ny = y + Math.sin(a / 12 * TAU) * r; if (!cellBlocked(nx, ny) && !blockedAt(nx, ny, 12)) return [nx, ny]; } return [x, y]; }
{ const _st = stepTo; stepTo = function (e, tx, ty, sp, dt) {
  const ox = e.x, oy = e.y; _st.apply(this, arguments);
  try { if (e && e.d && !canSwim(e) && G.W && cellBlocked(e.x, e.y) && !cellBlocked(ox, oy)) {
    // önce eksenlerden birinde kaymayı dene, olmazsa dur
    if (!cellBlocked(e.x, oy)) e.y = oy; else if (!cellBlocked(ox, e.y)) e.x = ox; else { e.x = ox; e.y = oy; }
    if (e.st === 'idle') e.wT = 0;
  } } catch (err) {}
}; }
{ const _mm = makeMapEnemy; makeMapEnemy = function (type, x, y) {
  const e = _mm.apply(this, arguments);
  try { if (e && G.W && !canSwim(e) && cellBlocked(e.x, e.y)) { const [nx, ny] = landNear(e.x, e.y); e.x = e.hx = nx; e.y = e.hy = ny; } } catch (err) {}
  return e;
}; }

/* ---- Nitelik puanları: seviye başına 4 puan (eskiden 3), her 10. seviyede +5 ek; dağıtınca ne kazandığını gösterir ---- */
const PTS_LV = 4, PTS_MILE = 5;
{ const _ax = addXp; addXp = function () {
  const p = G.p, l0 = p ? p.lvl : 0; const r = _ax.apply(this, arguments);
  try { if (p && p.lvl > l0) { let add = 0; for (let l = l0 + 1; l <= p.lvl; l++) { add += PTS_LV - 3; if (l % 10 === 0) { add += PTS_MILE; banner('Dönüm noktası: ' + l + '. seviye', '+' + PTS_MILE + ' ek nitelik puanı'); } } p.pts += add; } } catch (e) {}
  return r;
}; }
// eski karakterlere geriye dönük puan
setInterval(() => { try { const p = G.p; if (p && !p._pts5 && p.lvl) { p._pts5 = 1; p.pts += (p.lvl - 1) * (PTS_LV - 3) + Math.floor(p.lvl / 10) * PTS_MILE; } } catch (e) {} }, 1500);
SAVEF.push('_pts5');
// bir puan neye yarar
function statGain(k) { const p = G.p, C = CLS[p.cls], o = []; const s = { atk: 0, hp: 0, mp: 0, def: 0, crit: 0, spd: 0 };
  if (k === C.primary) s.atk += 1.5; if (k === 'str' && C.primary !== 'str') s.atk += .4; if (k === 'int' && C.primary !== 'int') s.atk += .3;
  if (k === 'vit') { s.hp += 8; s.def += .4; } if (k === 'int' && !C.rage) s.mp += 3.5; if (k === 'agi') { s.def += .3; s.crit += .25; s.spd += .25; } if (k === 'str') s.def += .2;
  for (const x in s) if (s[x]) o.push('+' + (s[x] % 1 ? s[x].toFixed(2).replace(/0$/, '') : s[x]) + (x === 'crit' ? '%' : '') + ' ' + (x === 'mp' ? C.res : STN[x]));
  return o.join(' · ');
}
{ const _as = addStat; addStat = function (k, n) {
  const p = G.p, b = { atk: p.atk, def: p.def, hp: p.maxHp, mp: p.maxMp, crit: p.crit, spd: p.spd };
  _as.apply(this, arguments);
  try { const a = { atk: p.atk, def: p.def, hp: p.maxHp, mp: p.maxMp, crit: p.crit, spd: p.spd };
    setTimeout(() => { for (const x in a) { const d = a[x] - b[x]; if (Math.abs(d) < .01) continue; const el = document.querySelector('.sgrid [data-stt="' + x + '"]'); if (!el) continue;
      const f = document.createElement('i'); f.className = 'sdelta'; f.textContent = '+' + (d % 1 ? d.toFixed(1) : d); el.appendChild(f); el.classList.add('sflash'); setTimeout(() => { f.remove(); el.classList.remove('sflash'); }, 1400); } }, 30);
  } catch (e) {}
}; }
{ const _ri = renderInv; if (typeof _ri === 'function') renderInv = function () {
  const r = _ri.apply(this, arguments);
  try { const p = G.p; document.querySelectorAll('.srow[data-stt]').forEach(row => { const k = row.dataset.stt; if (!['str', 'agi', 'int', 'vit'].includes(k) || row.querySelector('.sgain')) return;
    row.insertAdjacentHTML('beforeend', '<small class="sgain">1 puan: ' + statGain(k) + '</small>');
    if (p.pts >= 2 && !row.querySelector('[data-act^="statall:"]')) row.querySelector('.pb:last-of-type') && row.querySelector('.pb:last-of-type').insertAdjacentHTML('afterend', '<button class="pb" data-act="statall:' + k + '">Tümü</button>'); }); } catch (e) {}
  return r;
}; }
{ const _a = act; act = function (a) { const [k, v] = String(a).split(':'); if (k === 'statall') { addStat(v, G.p.pts); return; } return _a.apply(this, arguments); }; }

/* ---- Savaş hızı: kalıcı (×1 / ×2 / ×3 / ×4), ayarlarda da seçilebilir ---- */
try { const s = +localStorage.getItem('eld_bspd'); if (s >= 1 && s <= 4) G.speed = s; } catch (e) {}
{ const _a = act; act = function (a) {
  if (a === 'spd') { G.speed = (G.speed || 1) >= 4 ? 1 : (G.speed || 1) + 1; try { localStorage.setItem('eld_bspd', G.speed); } catch (e) {} const b = $('spdBtn'); if (b) { b._h = null; } toast('Savaş hızı ×' + G.speed); if ($('pSet') && $('pSet').classList.contains('open')) openSettings(); return; }
  const [k, v] = String(a).split(':'); if (k === 'bspd') { G.speed = +v; try { localStorage.setItem('eld_bspd', G.speed); } catch (e) {} openSettings(); return; }
  return _a.apply(this, arguments); }; }
{ const _sh = setHTML; setHTML = function () { const h = _sh.apply(this, arguments);
  const row = '<div class="srow"><span>Savaş animasyon hızı</span><span class="chips">' + [1, 2, 3, 4].map(n => '<button class="chip' + ((G.speed || 1) === n ? ' sel' : '') + '" data-act="bspd:' + n + '">×' + n + '</button>').join('') + '</span></div>';
  return h.replace('<div class="sgrp"><h5>Oyun</h5>', '<div class="sgrp"><h5>Oyun</h5>' + row); }; }

/* ---- Güçlendirme (+ basma): "Animasyonu atla" seçeneği; açıkken sonuç anında gelir ---- */
let ENHSKIP = false; try { ENHSKIP = localStorage.getItem('eld_enhskip') === '1'; } catch (e) {}
{ const _sh = enhStageHTML; enhStageHTML = function (p) {
  const h = _sh.apply(this, arguments);
  return h.replace(/(<button class="btn big gold enhgo"[^>]*>GÜÇLENDİR<\/button>)/, '$1<label class="enhskip"><input type="checkbox" data-act="enhskiptog"' + (ENHSKIP ? ' checked' : '') + '> Animasyonu atla</label>');
}; }
{ const _a = act; act = function (a) {
  const [k, v] = String(a).split(':');
  if (k === 'enhskiptog') { ENHSKIP = !ENHSKIP; try { localStorage.setItem('eld_enhskip', ENHSKIP ? '1' : '0'); } catch (e) {} refreshUI(); return; }
  if (k === 'enh2' && ENHSKIP) {
    if (ENHA) { ENHA = null; }
    const it = findItem(v); if (!it) return; const before = it.enh || 0;
    G._muteSfx = 1; try { enhance(v); } finally { G._muteSfx = 0; }
    const after = it.enh || 0, res = after > before ? 'ok' : after < before ? 'down' : 'fail';
    if (res === 'ok') { sfx('n/lvlup/glassbell', .6); enhSparks && enhSparks(20, ['#fff4c0', '#ffd04a', '#ffffff']); } else if (res === 'down') sfx('k:explode', .45); else sfx('k:fail', .6);
    setTimeout(() => { const st = document.querySelector('.enhs'); if (st) { st.classList.remove('rok', 'rdown', 'rfail'); void st.offsetWidth; st.classList.add('r' + res); } }, 20);
    return;
  }
  return _a.apply(this, arguments);
}; }

/* ---- Kapı Bekçisi yalnızca Sonsuz Kule: Sv 40'tan itibaren (Donmuş Zirve ve sonrası); zindanlar sonraki güncellemede ---- */
const TOWER_LV2 = 40;
ZONES.forEach(Z => { if (Z.lv[0] < TOWER_LV2) Z.npcs = (Z.npcs || []).filter(n => n.role !== 'rift'); else (Z.npcs || []).forEach(n => { if (n.role === 'rift') n.hi = 'Kule sonsuza uzanır. Her kat bir öncekinden zor; rekorunu kır, ödülünü al.'; }); });
ROLEN.rift = 'Sonsuz Kule';
if (typeof NPC_TITLE !== 'undefined') NPC_TITLE.rift = ['Kule Bekçisi · Sonsuz Kule', '#c9a0ff'];
if (typeof ROLED !== 'undefined') ROLED.rift = 'Sonsuz Kule: her katı daha zor bir meydan okuma.';
{ const _rh = riftHTML; riftHTML = function () { let h = _rh.apply(this, arguments); const i = h.indexOf('<div class="rcard tw">'); if (i < 0) return h; h = '<div class="riftc">' + h.slice(i);
  if (G.p.lvl < TOWER_LV2) h = h.replace(/<button class="btn[^"]*"[^>]*>[^<]*<\/button>/g, '').replace('</p><p>Rekorun', '</p><p><button class="btn" disabled>Sv ' + TOWER_LV2 + '\'te açılır</button></p><p>Rekorun');
  return h; }; }
{ const _a = act; act = function (a) { const s = String(a); if (s.startsWith('rift:dg')) return; if (s.startsWith('rift:tw') && G.p.lvl < TOWER_LV2) { toast('Sonsuz Kule Sv ' + TOWER_LV2 + '\'te açılır'); return; } return _a.apply(this, arguments); }; }
