/* ================= ZİNDAN II: iç tasarım, hareket, tuzaklar, bulmacalar, giriş yerleri =================
   - Hareket: daha hızlı, gövde genişliğiyle çarpışma (duvara gömülmez), yumuşak kamera
   - Görünüm: oda türüne göre süsleme (boss odasında halı, sütunlar, mangallar, sancaklar), yosun, çatlak, su birikintisi, örümcek ağı
   - Tuzaklar: dikenler kalkmadan önce kırmızı uyarı; alev ızgaraları (uyarı → alev), oda temizlenince mangallar yanar
   - Bulmacalar dünyanın içinde: Sıralı Levhalar (ışıkların sırasını izle, aynı sırayla bas), Kollar ve Duvar Yazısı (yazıdaki rün sırasıyla kolları çek)
   - Girişler haritanın kenar ve köşelerinde, kayalık/duvar dibinde */
const RUNES = [['ᚠ', 'Servet'], ['ᚢ', 'Güç'], ['ᚦ', 'Diken'], ['ᚨ', 'Nefes'], ['ᚱ', 'Yol'], ['ᚲ', 'Meşale']];
const ROOMN = { start: 'Giriş', mon: 'Muhafız Salonu', plates: 'Levha Odası', seal: 'Mühür Odası', chest: 'Hazine Odası', rest: 'Sunak Odası', key: 'Anahtar Odası', boss: 'Efendinin Salonu' };
function dgFree(D, x, y) { for (const [dx, dy] of [[-12, -4], [12, -4], [-12, 8], [12, 8]]) if (!dgWalk(D, Math.floor((x + dx) / DGT), Math.floor((y + dy) / DGT))) return false; return true; }

// ---- üretim sonrası: bulmacalar, tuzaklar, süsler ----
{ const _gen = dgGen; dgGen = function (E, att) {
  const D = _gen.apply(this, arguments); if (!D) return D;
  try {
    const R = dgRng(dgHash(E.id) + (att || 0) * 31 + 5), pk = A => A[Math.floor(R() * A.length)];
    const add = (k, tx, ty, room, o) => { const ob = Object.assign({ k, tx, ty, x: (tx + .5) * DGT, y: (ty + .5) * DGT, room }, o || {}); D.objs.push(ob); return ob; };
    const freeT = (r, m) => { for (let t = 0; t < 200; t++) { const x = r.x + m + Math.floor(R() * (r.w - m * 2)), y = r.y + m + Math.floor(R() * (r.h - m * 2)); if (!D.objs.some(o => o.tx === x && o.ty === y)) return [x, y]; } return [r.x + 1, r.y + 1]; };
    D.simon = {}; D.roomSeen = {};
    for (const r of D.rooms) {
      // Mühür odası → kollar + duvar yazısı (%70)
      if (r.type === 'seal' && R() < .7) {
        D.objs = D.objs.filter(o => !(o.k === 'seal' && o.room === r.i));
        const n = 3 + (E.tier >= 2 ? 1 : 0), runes = RUNES.slice().sort(() => R() - .5).slice(0, n), order = runes.map((_, i) => i).sort(() => R() - .5);
        const cx = r.x + Math.floor(r.w / 2); add('tablet', cx, r.y, r.i, { solid: 1, order, runes, done: 0 });
        const xs = [...Array(n)].map((_, i) => r.x + 1 + Math.round((i + .5) * (r.w - 2) / n));
        xs.forEach((x, i) => add('lever', Math.min(r.x + r.w - 2, x), r.y + r.h - 2, r.i, { solid: 1, rune: runes[i], idx: i, down: 0 }));
        D.lever = D.lever || {}; D.lever[r.i] = { pos: 0 };
        for (const gt of D.gates) if (gt.prev === r.i && gt.need === 'seal') gt.need = 'lever';
      }
      // Levha odası → sıralı levhalar
      if (r.type === 'plates') { const P = D.objs.filter(o => o.k === 'plate' && o.room === r.i); D.simon[r.i] = { order: P.map((_, i) => i).sort(() => R() - .5), pos: 0, show: -1, t: 0, plates: P }; }
      // alev ızgaraları
      if (r.type === 'mon' && E.tier >= 1 && R() < .6) { const y = r.y + Math.floor(r.h / 2); for (let x = r.x + 1; x < r.x + r.w - 1; x += 2) if (!D.objs.some(o => o.tx === x && o.ty === y)) add('vent', x, y, r.i, { off: (x - r.x) * .12 }); }
      // süsler
      const deco = (d, tx, ty, s, dy) => D.objs.push({ k: 'deco', d, tx, ty, x: (tx + .5) * DGT, y: (ty + .5) * DGT + (dy || 0), room: r.i, s: s || 1 });
      if (r.type === 'boss') { deco('pillar_b1', r.x + 1, r.y + 1, 1); deco('pillar_b1', r.x + r.w - 2, r.y + 1, 1); deco('pillar_b2', r.x + 1, r.y + r.h - 2, 1); deco('pillar_b2', r.x + r.w - 2, r.y + r.h - 2, 1);
        const cx = r.x + Math.floor(r.w / 2), cy = r.y + Math.floor(r.h / 2); add('brazier', cx - 3, cy, r.i, { lit: 1, solid: 1 }); add('brazier', cx + 3, cy, r.i, { lit: 1, solid: 1 });
        for (let x = r.x + 2; x < r.x + r.w - 2; x += 3) deco(pk(['td_ban_r', 'td_ban_k']), x, r.y - 1, .9, 34); }
      if (r.type === 'mon' || r.type === 'key') { const [a, b] = freeT(r, 1); add('brazier', a, b, r.i, { lit: 0, solid: 1 }); for (let k = 0; k < 2; k++) { const [x, y] = freeT(r, 0); deco(pk(['rubble_w', 'stones_dark', 'tomb_slab', 'statue_head', 'ribs', 'pebbles']), x, y, .9); } }
      if (r.type === 'chest') { for (let k = 0; k < 3; k++) { const [x, y] = freeT(r, 0); deco(pk(['barrel', 'crate', 'td_barrel_s', 'td_table']), x, y, .9); } }
      if (r.type === 'rest') { for (let k = 0; k < 3; k++) { const [x, y] = freeT(r, 0); deco(pk(['mush_brown', 'mush_red', 'pebbles', 'fern']), x, y, .9); } }
      if (r.type === 'seal' || r.type === 'plates') { const [x, y] = freeT(r, 0); deco(pk(['td_st_knight', 'golem_statue', 'statue_head']), x, y, .8); }
    }
  } catch (e) { console.warn('zindan II üretim', e); }
  return D;
}; }

// ---- görünüm: döşeme ayrıntıları ----
{ const _bk = dgBake; dgBake = function (D) {
  const cv = _bk.apply(this, arguments);
  try { const c = cv.getContext('2d'), R = dgRng(dgHash(D.E.id) + 99), T = DGT;
    // koridorlar biraz daha koyu
    c.fillStyle = 'rgba(0,0,0,.22)'; for (let y = 0; y < D.H; y++) for (let x = 0; x < D.W; x++) if (D.g[y][x] === 2) c.fillRect(x * T, y * T, T, T);
    for (const r of D.rooms) {
      // yosun, çatlak, su birikintisi, kan lekesi
      for (let k = 0; k < 3 + Math.floor(R() * 4); k++) { const x = (r.x + R() * r.w) * T, y = (r.y + R() * r.h) * T, t = R();
        if (t < .35) { c.fillStyle = 'rgba(70,110,50,.28)'; for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(x + (R() - .5) * 30, y + (R() - .5) * 18, 4 + R() * 7, 0, TAU); c.fill(); } }
        else if (t < .6) { c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); let px = x, py = y; for (let i = 0; i < 4; i++) { px += (R() - .5) * 26; py += R() * 14; c.lineTo(px, py); } c.stroke(); }
        else if (t < .82) { const g = c.createRadialGradient(x, y, 2, x, y, 26); g.addColorStop(0, 'rgba(120,160,200,.35)'); g.addColorStop(1, 'rgba(60,90,130,0)'); c.fillStyle = g; c.beginPath(); c.ellipse(x, y, 30, 14, 0, 0, TAU); c.fill(); }
        else { c.fillStyle = 'rgba(110,20,20,.35)'; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(x + (R() - .5) * 20, y + (R() - .5) * 12, 2 + R() * 5, 0, TAU); c.fill(); } } }
      // örümcek ağları üst köşelerde
      for (const [cx, sx] of [[r.x * T, 1], [(r.x + r.w) * T, -1]]) { const cy = r.y * T; c.strokeStyle = 'rgba(220,220,220,.22)'; c.lineWidth = 1; for (let i = 1; i <= 3; i++) { c.beginPath(); c.arc(cx, cy, i * 11, sx > 0 ? 0 : Math.PI / 2, sx > 0 ? Math.PI / 2 : Math.PI); c.stroke(); } for (let a = 0; a <= 3; a++) { const an = (sx > 0 ? 0 : Math.PI / 2) + a * Math.PI / 6; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(an) * 36, cy + Math.sin(an) * 36); c.stroke(); } }
      // boss odası: kızıl halı
      if (r.type === 'boss') { const cx = (r.x + r.w / 2) * T; c.fillStyle = '#5a1418'; c.fillRect(cx - T * .9, r.y * T + T * .5, T * 1.8, (r.h - 1) * T); c.fillStyle = '#8a2a20'; c.fillRect(cx - T * .9, r.y * T + T * .5, 5, (r.h - 1) * T); c.fillRect(cx + T * .9 - 5, r.y * T + T * .5, 5, (r.h - 1) * T);
        c.fillStyle = 'rgba(220,170,60,.5)'; for (let y = r.y * T + T; y < (r.y + r.h) * T - T / 2; y += T) { c.beginPath(); c.moveTo(cx, y - 8); c.lineTo(cx + 8, y); c.lineTo(cx, y + 8); c.lineTo(cx - 8, y); c.fill(); } }
      // mühür/levha odası: rün dairesi
      if (r.type === 'seal' || r.type === 'plates') { const cx = (r.x + r.w / 2) * T, cy = (r.y + r.h / 2) * T; c.strokeStyle = 'rgba(160,120,255,.25)'; c.lineWidth = 3; c.beginPath(); c.arc(cx, cy, T * 1.6, 0, TAU); c.stroke(); c.beginPath(); c.arc(cx, cy, T * 1.1, 0, TAU); c.stroke(); }
    }
  } catch (e) { console.warn(e); }
  return cv;
}; }

// ---- adım: oda adları, sıralı levhalar, alev ızgaraları, mangallar ----
{ const _st = dgStep; dgStep = function (D, dt) {
  _st.apply(this, arguments);
  try { if (DG !== D || G.bt) return; const ptx = Math.floor(D.px / DGT), pty = Math.floor(D.py / DGT), pr = D.rooms.find(r => ptx >= r.x && ptx < r.x + r.w && pty >= r.y && pty < r.y + r.h);
    if (pr && !D.roomSeen[pr.i]) { D.roomSeen[pr.i] = 1; if (pr.i > 0) { dgPop(D, ROOMN[pr.type] || 'Oda', '#d8ccb0'); if (D.simon[pr.i]) simonShow(D, pr.i); if (D.lever && D.lever[pr.i]) feed('⛫ Duvarda bir yazı var. Okumak için tıkla, sonra kolları o sırayla çek.', 1); } }
    // sıralı levha gösterimi
    for (const k in D.simon) { const S = D.simon[k]; for (const p of S.plates) if (p.glow > 0) p.glow -= dt * 1.6; if (S.show >= 0) { S.t -= dt; if (S.t <= 0) { if (S.show >= S.order.length) S.show = -1; else { const pl = S.plates[S.order[S.show]]; pl.glow = 1; blip(500 + S.show * 90); S.show++; S.t = .7; } } } }
    // alev ızgaraları
    for (const o of D.objs) if (o.k === 'vent') { const ph = (D.t + o.off) % 3.2; o.warn = ph > 2 && ph < 2.5; o.fire = ph >= 2.5;
      if (o.fire && o.tx === ptx && o.ty === pty && !(o.hitT > D.t)) { o.hitT = D.t + .9; const p = G.p, dmg = Math.max(1, Math.round(p.maxHp * (.08 + D.E.tier * .02))); p.hp = Math.max(1, p.hp - dmg); dgPop(D, '-' + dmg + ' 🔥', '#ff8a3a'); sfx('k:fire1', .4); updHUD(); } }
    // oda temizlenince mangallar yanar
    for (const o of D.objs) if (o.k === 'brazier' && !o.lit && !D.mons.some(m => m.room === o.room && m.alive)) { o.lit = 1; sfx('k:fire1', .3); }
  } catch (e) { console.warn(e); }
}; }
function simonShow(D, ri) { const S = D.simon[ri]; if (!S || S.done) return; S.pos = 0; S.show = 0; S.t = .6; for (const p of S.plates) p.on = 0; feed('⛫ Levhalar sırayla parlıyor: sırayı aklında tut ve aynı sırayla üzerlerine bas.', 1); }
function dgPlateStep(D, o) {
  const S = D.simon[o.room]; if (!S) { o.on = 1; sfx('k:earth1', .5); feed('Taş levha yerine oturdu.', 1); return; }
  if (S.show >= 0) return; const idx = S.plates.indexOf(o);
  if (idx === S.order[S.pos]) { o.on = 1; o.glow = 1; S.pos++; blip(600 + S.pos * 100); if (S.pos >= S.order.length) { S.done = 1; sfx('k:door', .5); feed('⛫ Doğru sıra! Mekanizma çözüldü.', 1); } }
  else { const p = G.p, dmg = Math.max(1, Math.round(p.maxHp * .05)); p.hp = Math.max(1, p.hp - dmg); dgPop(D, 'Yanlış sıra! -' + dmg, '#ff6a5a'); sfx('miss-2'); updHUD(); for (const q of S.plates) { q.on = 0; q.cd = D.t + 1.2; } setTimeout(() => { if (DG === D) simonShow(D, o.room); }, 1300); }
}

// ---- etkileşim: kollar, duvar yazısı ----
{ const _u = dgUse; dgUse = function (D, o) {
  if (o.k === 'tablet') { const s = o.order.map(i => o.runes[i][0] + ' ' + o.runes[i][1]).join('  →  '); banner('Duvar Yazısı', o.done ? 'Mekanizma zaten çözüldü' : s); feed('⛫ Duvar yazısı: <b>' + s + '</b>', 1); o.read = 1; return; }
  if (o.k === 'lever') { const T = D.objs.find(q => q.k === 'tablet' && q.room === o.room), L = D.lever[o.room]; if (!T || T.done) return; if (o.down) return;
    if (o.idx === T.order[L.pos]) { o.down = 1; L.pos++; sfx('k:door', .35); dgPop(D, o.rune[0], '#c8a0ff'); if (L.pos >= T.order.length) { T.done = 1; feed('⛫ Kollar yerine oturdu, mühür kırıldı.', 1); } }
    else { const p = G.p, dmg = Math.max(1, Math.round(p.maxHp * .06)); p.hp = Math.max(1, p.hp - dmg); dgPop(D, 'Duvardan ok fırladı! -' + dmg, '#ff6a5a'); sfx('k:hit1', .5); updHUD(); L.pos = 0; for (const q of D.objs) if (q.k === 'lever' && q.room === o.room) q.down = 0; if (!T.read) toast('Önce duvar yazısını oku.'); }
    return; }
  if (o.k === 'brazier') return;
  return _u.apply(this, arguments);
}; }

// ---- çizim: yeni nesneler ----
function dgDrawObj(c, o, t, hv, D) {
  const x = o.x, y = o.y;
  if (o.k === 'lever') { c.fillStyle = '#2a2420'; c.fillRect(x - 10, y - 6, 20, 14); c.fillStyle = '#5a5048'; c.fillRect(x - 8, y - 4, 16, 10);
    const a = o.down ? .9 : -.9; c.strokeStyle = '#8a7a60'; c.lineWidth = 4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(a) * 24, y - Math.cos(a) * 24); c.stroke(); c.fillStyle = o.down ? '#7be07b' : '#c8a0ff'; c.beginPath(); c.arc(x + Math.sin(a) * 24, y - Math.cos(a) * 24, 5, 0, TAU); c.fill();
    label(c, o.rune[0], x, y - 36, o.down ? '#7be07b' : '#c8a0ff', 16); if (hv) label(c, 'Kol: ' + o.rune[1], x, y - 56, '#ffe08a', 11); return true; }
  if (o.k === 'tablet') { c.fillStyle = '#3a342e'; c.fillRect(x - 30, y - 30, 60, 40); c.fillStyle = '#56504a'; c.fillRect(x - 27, y - 27, 54, 34); c.fillStyle = o.done ? '#7be07b' : '#c8a0ff'; c.font = '13px serif'; c.textAlign = 'center'; c.fillText(o.order.map(i => o.runes[i][0]).join(' '), x, y - 6);
    label(c, o.done ? 'Çözüldü' : 'Duvar Yazısı', x, y - 40, hv ? '#ffe08a' : '#c8b890', 11); return true; }
  if (o.k === 'brazier') { c.fillStyle = '#2a2420'; c.fillRect(x - 3, y - 18, 6, 22); c.fillStyle = '#4a4038'; c.beginPath(); c.ellipse(x, y - 20, 16, 7, 0, 0, TAU); c.fill(); if (o.lit) drawFlame(c, x, y - 26, 1.1, t + x); return true; }
  if (o.k === 'vent') { c.fillStyle = '#1a1612'; c.fillRect(x - 18, y - 12, 36, 24); c.fillStyle = o.warn ? '#ff7a3a' : '#3a2a22'; for (let i = 0; i < 4; i++) c.fillRect(x - 14 + i * 8, y - 9, 4, 18);
    if (o.fire) { c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 5; i++) drawFlame(c, x + (i - 2) * 6, y - 6 - Math.sin(t * 20 + i) * 4, .9 + Math.random() * .3, t * 3 + i); glowXY(c, x, y - 20, 50, 'rgba(255,120,40,.5)'); c.restore(); } return true; }
  return false;
}

// ---- girişler: harita kenarlarında ve köşelerde, kaya/duvar dibinde ----
dgEntrances = function () {
  const W = G.W, zi = G.zi, R = dgRng(zi * 9173 + 77), n = zi === 0 ? 2 : 3, L = [], M = 340;
  const cand = [];
  for (let t = 0; t < 6000 && cand.length < 400; t++) {
    const side = Math.floor(R() * 4), u = R(), band = M + R() * 420;
    let x = side === 0 ? band : side === 1 ? WZ.w - band : 400 + u * (WZ.w - 800), y = side === 2 ? band : side === 3 ? WZ.h - band : 400 + u * (WZ.h - 800);
    if (blockedAt(x, y, 34)) continue; const cx = WZ.w / 2, cy = WZ.h / 2, dx = (cx - x), dy = (cy - y), dl = Math.hypot(dx, dy);
    if (blockedAt(x + dx / dl * 90, y + dy / dl * 90, 20)) continue; // önü açık olsun
    let rock = 0; for (let a = 0; a < 8; a++) if (blockedAt(x + Math.cos(a * Math.PI / 4) * 110, y + Math.sin(a * Math.PI / 4) * 110, 16)) rock++;
    if (Math.hypot(x - W.camp.x, y - W.camp.y) < W.camp.r + 900) continue; if ((W.towns || []).some(q => Math.hypot(x - q.x, y - q.y) < q.r + 500)) continue;
    if (Math.hypot(x - W.boss.x, y - W.boss.y) < 800 || (W.puz || []).some(q => Math.hypot(q.x - x, q.y - y) < 400)) continue;
    const corner = Math.min(x, WZ.w - x) < 1100 && Math.min(y, WZ.h - y) < 1100 ? 2 : 0;
    cand.push({ x, y, s: rock * 1.5 + corner + R() });
  }
  cand.sort((a, b) => b.s - a.s);
  for (const q of cand) { if (L.length >= n) break; if (L.some(o => Math.hypot(o.x - q.x, o.y - q.y) < 2200)) continue; const i = L.length, tier = Math.min(2, i);
    L.push({ id: 'dg' + zi + '_' + i, x: q.x, y: q.y, tier, name: DGN[(zi * 3 + i * 5) % DGN.length], lv: Math.min(100, G.Z.lv[1] + tier * 2) }); }
  return L;
};
