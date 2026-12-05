/* ================= BALIKÇILIK v3 =================
   Stardew mantığı aynı: basılı tut, yeşil çubuğu balığın üstünde tut, ilerleme dolunca balık senin.
   Yeni olan: her balık türünün kendi davranışı, görünüşü ve zorluğu var; sualtı sahnesi, kusursuz yakalama,
   balık boyu ve rekorlar, ilk kez yakalanan türün tanıtımı. */
SAVEF.push('fishDex', 'goldPick', 'chNose', 'seenMush', 'chSeen', 'chTry');

// tür profili: davranış, zorluk (0-100), çubuk boyu çarpanı, gövde [uzunluk, yükseklik], renkler, desen, boy aralığı (cm)
const FPROF = {
  'Gölet Sazanı':            { mv: 'smooth',  d: 12, bar: 1.15, L: 20, H: 10, c: '#c89a4a', b: '#f0d8a0', f: '#a87a30', pat: 'scale',  cm: [18, 45],  tx: 'Ağır ve tembel. Yavaşça bir yukarı bir aşağı süzülür.' },
  'Gümüş Alabalık':          { mv: 'zigzag',  d: 22, bar: 1.05, L: 22, H: 8,  c: '#b8c8d8', b: '#f4f8ff', f: '#8aa0b8', pat: 'stripe', st: '#e88aa0', cm: [20, 60], tx: 'Düzenli bir ritimle zikzak çizer. Ritmi yakala.' },
  'Çamur Yayını':            { mv: 'sinker',  d: 20, bar: 1.1,  L: 26, H: 8,  c: '#5a4a38', b: '#9a8a70', f: '#3e3226', pat: 'whisk',  cm: [30, 90],  tx: 'Dibe yapışır, arada bir yukarı kısa hamle yapar.' },
  'Benekli Turna':           { mv: 'dart',    d: 38, bar: .95,  L: 28, H: 7,  c: '#6a8a3a', b: '#d8e0a0', f: '#4a6a28', pat: 'spots',  st: '#e8e0a0', cm: [40, 110], tx: 'Pusu avcısı: aniden fırlar, sonra durur.' },
  'Mavi Levrek':             { mv: 'mixed',   d: 34, bar: 1,    L: 22, H: 10, c: '#3a7ac8', b: '#c0dcf8', f: '#2a5a98', pat: 'bars',   st: '#1e3a68', cm: [25, 70],  tx: 'Huysuz: kâh sakin, kâh hırçın. Ne yapacağı belli olmaz.' },
  'Ay Balığı':               { mv: 'floater', d: 46, bar: .95,  L: 16, H: 16, c: '#c8d0f0', b: '#f4f4ff', f: '#9aa4d8', pat: 'glow',   st: '#e0e8ff', cm: [15, 40],  tx: 'Yüzeye yakın durur, ışığa doğru ani sıçramalar yapar.' },
  'Hayalet Somon':           { mv: 'phase',   d: 54, bar: .95,  L: 24, H: 9,  c: '#a0e8e0', b: '#e8fff8', f: '#70c0b8', pat: 'ghost',  cm: [40, 100], tx: 'Arada bir görünmez olur. Kabarcıklarından izini sür.' },
  'Ejder Pulu Balık':        { mv: 'burst',   d: 64, bar: .9,   L: 26, H: 10, c: '#c83a2a', b: '#f8b060', f: '#8a1e14', pat: 'scale',  cm: [50, 130], tx: 'Bekler, güç toplar, sonra suyun bir ucundan öbürüne atılır.' },
  'Kraliyet Mersini':        { mv: 'heavy',   d: 60, bar: .9,   L: 32, H: 9,  c: '#6a6a7a', b: '#c8c8d0', f: '#484858', pat: 'plates', cm: [80, 220], tx: 'Çok ağır: çubuğu aşağı çeker. Bırakma, sürekli tut.' },
  'Altın Sazan':             { mv: 'zigdart', d: 78, bar: .85,  L: 20, H: 11, c: '#ffc83a', b: '#fff0a0', f: '#d8901a', pat: 'shine',  cm: [30, 80],  tx: 'Hem zikzak çizer hem fırlar. Efsaneler bu balığı anlatır.' },
  'Kadim Leviathan Yavrusu': { mv: 'boss',    d: 88, bar: .8,   L: 36, H: 13, c: '#2a6a6a', b: '#80c8b0', f: '#1a4848', pat: 'plates', st: '#5af0d0', cm: [150, 400], tx: 'Davranışını birkaç saniyede bir değiştirir. Gerçek bir sınav.' }
};
const FMV_N = { smooth: 'Sakin', zigzag: 'Zikzak', sinker: 'Dipte', dart: 'Fırlayan', mixed: 'Huysuz', floater: 'Yüzeyde', phase: 'Hayalet', burst: 'Atılgan', heavy: 'Ağır', zigdart: 'Kaprisli', boss: 'Kadim' };
const fishProf = f => FPROF[f[0]] || { mv: 'mixed', d: 20 + f[1] * 15, bar: 1, L: 20, H: 9, c: FCOL[f[1]], b: '#fff', f: '#888', pat: 'scale', cm: [20, 60], tx: '' };
const fStars = d => '★'.repeat(1 + Math.floor(d / 20)) + '<i>' + '☆'.repeat(4 - Math.floor(d / 20)) + '</i>';

{ const _fs = fishStart; fishStart = function (sp) {
  _fs.apply(this, arguments); const F = G.fish; if (!F) return;
  const P = fishProf(F.f), lv = profGet('fish').lv;
  F.pf = P; F.mv = P.mv; F.diff = Math.max(8, P.d - Math.min(14, lv * .35)); F.bh = Math.min(.46, F.bh * P.bar);
  F.perfect = true; F.bub = []; F.shake = 0; F.vis = 1; F.mode = P.mv === 'boss' ? 'zigzag' : P.mv; F.modeT = 3; F.rest = 0; F.ang = 0;
  F.cm = Math.round(P.cm[0] + (P.cm[1] - P.cm[0]) * Math.pow(Math.random(), 1.6));
  fishRender();
}; }

fishRender = function () {
  const F = G.fish, B = $('fishBody'); if (!F || !B) return;
  const dex = (G.p.fishDex || {})[F.f[0]];
  B.innerHTML = '<div class="fw3"><canvas id="fcv" width="200" height="320"></canvas><div class="fside3">' +
    '<div class="fs-h"><b id="fname">Bir şey oltaya vurdu!</b><small id="fsub">Hazırlan…</small></div>' +
    '<div id="finfo" class="fs-i"></div>' +
    '<div class="fs-dex">' + (dex ? 'Daha önce <b>' + dex.n + '</b> kez tuttun · rekor <b>' + dex.best + ' cm</b>' : 'Bu bölgenin sularında neler yaşıyor, bilmiyorsun.') + '</div>' +
    '<div class="fhint"><i class="m1"></i><span>Basılı tut ya da Boşluk: çubuk yükselir<br>Bırak: çubuk batar</span></div><div id="fmsg" class="fmsg"></div></div></div>';
  const dn = e => { e.preventDefault(); if (G.fish) G.fish.hold = true; }, up = () => { if (G.fish) G.fish.hold = false; };
  B.onmousedown = dn; B.ontouchstart = dn; window.addEventListener('mouseup', up); window.addEventListener('touchend', up); fishDraw();
};
function fishReveal(F) {
  const n = $('fname'), s = $('fsub'), I = $('finfo'), P = F.pf, known = (G.p.fishDex || {})[F.f[0]];
  if (n) { n.textContent = known ? F.f[0] : FRAR[F.rar] + ' bir balık'; n.style.color = FCOL[F.rar]; }
  if (s) s.innerHTML = FRAR[F.rar] + ' · zorluk <span class="fst">' + fStars(F.diff) + '</span>';
  if (I) I.innerHTML = '<span class="fmv">' + FMV_N[P.mv] + '</span>' + (known ? P.tx : 'Davranışını izleyerek öğren.');
}

// ---- balık yapay zekâsı: davranışa göre hedef ve hız ----
function fishAI(F, dt) {
  const d = F.diff / 100;
  if (F.pf.mv === 'boss') { F.modeT -= dt; if (F.modeT <= 0) { F.mode = pick(['zigzag', 'dart', 'burst', 'sinker', 'floater', 'phase']); F.modeT = rnd(2.5, 4); fishMsg(FMV_N[F.mode] + '!', 'bad'); } }
  const mv = F.mode; F.ftT -= dt; F.vis = 1;
  if (mv === 'zigzag' || (mv === 'zigdart' && F.t % 6 < 3.5)) {
    const A = .18 + d * .2, w = 1.6 + d * 2.4; F.ft = Math.max(.06, Math.min(.94, .5 + Math.sin(F.t * w) * A + Math.sin(F.t * w * .37) * .18));
    F.fv += ((F.ft - F.fy) * (6 + d * 6) - F.fv * 3) * dt * 3;
  } else if (mv === 'burst') {
    if (F.rest > 0) { F.rest -= dt; F.fv *= Math.pow(.02, dt); F.shake = F.rest < .35 ? 1.5 : 0; if (F.rest <= 0) { F.ft = F.fy > .5 ? rnd(.05, .3) : rnd(.7, .95); F.fv = (F.ft - F.fy) * (3.5 + d * 2); F.ftT = .5; } }
    else { F.ftT -= 0; if (Math.abs(F.ft - F.fy) < .04 || F.ftT <= 0) F.rest = rnd(.8, 1.8) * (1.3 - d * .4); F.fv += ((F.ft - F.fy) * 8 - F.fv * 2) * dt * 3; }
  } else {
    if (F.ftT <= 0) {
      let tgt = F.fy + (Math.random() - .5) * (.25 + d * .9);
      if (mv === 'sinker' && Math.random() < .7) tgt = .04 + Math.random() * .25;
      if (mv === 'floater' && Math.random() < .7) tgt = .72 + Math.random() * .24;
      if (mv === 'heavy') tgt = F.fy + (Math.random() - .6) * (.3 + d * .5);
      if (mv === 'dart' || mv === 'zigdart') tgt = F.fy + (Math.random() < .5 ? -1 : 1) * rnd(.25, .5 + d * .3);
      F.ft = Math.max(.04, Math.min(.96, tgt));
      F.ftT = (mv === 'dart' || mv === 'zigdart' ? rnd(.35, .9) : mv === 'smooth' ? rnd(1.2, 2.2) : rnd(.5, 1.4)) * (1.2 - d * .5);
    }
    const k = mv === 'dart' || mv === 'zigdart' ? 6 + d * 7 : mv === 'smooth' ? 1.4 + d * 2 : mv === 'heavy' ? 2 + d * 2 : 2.5 + d * 4;
    F.fv += ((F.ft - F.fy) * k - F.fv * (mv === 'dart' || mv === 'zigdart' ? 2 : 3)) * dt * 3;
  }
  if (mv === 'phase') { const ph = (F.t * .55) % 1; F.vis = ph > .62 ? Math.max(.06, 1 - (ph - .62) * 12) : 1; if (ph > .7 && ph < .95 && F.ftT > .3) F.ftT = .2; }
  F.fy = Math.max(.03, Math.min(.97, F.fy + F.fv * dt));
  F.ang += ((Math.max(-.6, Math.min(.6, -F.fv * .9))) - F.ang) * Math.min(1, dt * 8);
}

fishLoop = function (now) {
  const F = G.fish; if (!F || !$('pFish').classList.contains('open')) { G.fish = null; return; }
  now = now || performance.now(); const dt = Math.min(.04, (now - (F._last || now)) / 1000); F._last = now; F.t += dt;
  if (F.intro > 0) { F.intro -= dt; if (F.intro <= 0) fishReveal(F); }
  // çubuk fiziği (ağır balık içerideyken aşağı çeker)
  const pull = F.in && (F.mode === 'heavy') ? .9 : 0;
  F.bv += ((F.hold ? 2.3 : -2.0) - pull) * dt; F.bv = Math.max(-1.6, Math.min(1.6, F.bv)); F.by += F.bv * dt;
  if (F.by < 0) { F.by = 0; F.bv = Math.abs(F.bv) > .25 ? -F.bv * .45 : 0; } if (F.by > 1 - F.bh) { F.by = 1 - F.bh; F.bv = 0; }
  if (F.intro <= 0) {
    fishAI(F, dt);
    F.in = F.fy >= F.by - .01 && F.fy <= F.by + F.bh + .01;
    F.prog += (F.in ? .22 * (1.05 - F.rar * .05) : -.12 * (1 + F.rar * .08)) * dt;
    if (!F.in && F.t > 1.6) F.perfect = false;
    if (F.in && !F._wasIn) sfx('k2:freel', .1); F._wasIn = F.in;
    if (F.in && Math.random() < dt * 14) F.bub.push({ x: rnd(-8, 8), y: F.fy, v: rnd(.15, .3), t: 0 });
    if (F.mode === 'phase' && F.vis < .5 && Math.random() < dt * 10) F.bub.push({ x: rnd(-4, 4), y: F.fy, v: rnd(.1, .2), t: 0, g: 1 });
    const T = F.tr; if (T && !T.got) { T.at -= dt; if (T.at <= 0) T.on = true; if (T.on) { const inT = T.y >= F.by && T.y <= F.by + F.bh; T.p = Math.max(0, Math.min(1, T.p + (inT ? .45 : -.25) * dt)); if (T.p >= 1) { T.got = true; sfx('k:chest', .6); fishMsg('Hazine!', 'perf'); } } }
    if (F.prog >= 1) { fishEnd(true); return; } if (F.prog <= 0) { fishEnd(false, 'Balık kaçtı…'); return; }
  }
  F.bub = F.bub.filter(b => (b.t += dt) < 1.4); F.bub.forEach(b => b.y += b.v * dt);
  fishDraw(); requestAnimationFrame(fishLoop);
};

// ---- çizim ----
function fishSprite(c, P, x, y, s, ang, wig, alpha) {
  const L = P.L * s, H = P.H * s; c.save(); c.translate(x, y); c.rotate(ang); c.globalAlpha = alpha;
  if (P.pat === 'glow' || P.pat === 'shine' || P.st === '#5af0d0') { c.save(); c.globalCompositeOperation = 'lighter'; glowXY(c, 0, 0, L * 1.1, P.pat === 'shine' ? 'rgba(255,210,80,.35)' : 'rgba(170,230,255,.3)'); c.restore(); }
  // kuyruk
  c.fillStyle = P.f; c.beginPath(); c.moveTo(L * .42, 0); c.lineTo(L * .72, -H * .55 + wig); c.lineTo(L * .62, wig * .3); c.lineTo(L * .72, H * .55 + wig); c.closePath(); c.fill();
  // sırt ve karın yüzgeci
  c.beginPath(); c.moveTo(-L * .1, -H * .42); c.quadraticCurveTo(L * .08, -H * .95, L * .25, -H * .38); c.fill();
  c.beginPath(); c.moveTo(0, H * .42); c.quadraticCurveTo(L * .12, H * .8, L * .22, H * .36); c.fill();
  // gövde
  const g = c.createLinearGradient(0, -H / 2, 0, H / 2); g.addColorStop(0, P.c); g.addColorStop(.55, P.c); g.addColorStop(1, P.b);
  c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, L * .5, H * .5, 0, 0, TAU); c.fill();
  c.save(); c.clip();
  if (P.pat === 'stripe') { c.fillStyle = P.st; c.fillRect(-L * .5, -H * .06, L, H * .14); }
  if (P.pat === 'bars') { c.fillStyle = P.st; for (let i = -2; i <= 2; i++) c.fillRect(i * L * .14 - 1, -H / 2, L * .05, H * .6); }
  if (P.pat === 'spots') { c.fillStyle = P.st; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(-L * .35 + (i * 37 % 70) / 100 * L, -H * .3 + (i * 53 % 50) / 100 * H, s * .9, 0, TAU); c.fill(); } }
  if (P.pat === 'scale' || P.pat === 'shine') { c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = .6; for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { c.beginPath(); c.arc(-L * .3 + i * L * .1, -H * .25 + j * H * .22, s * 1.4, -1.2, 1.2); c.stroke(); } }
  if (P.pat === 'plates') { c.fillStyle = P.st || 'rgba(255,255,255,.35)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-L * .38 + i * L * .13, -H * .38); c.lineTo(-L * .32 + i * L * .13, -H * .5); c.lineTo(-L * .26 + i * L * .13, -H * .38); c.fill(); } }
  if (P.pat === 'ghost') { c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-L * .5, -H * .1, L, H * .08); }
  c.fillStyle = 'rgba(255,255,255,.28)'; c.fillRect(-L * .3, -H * .32, L * .4, H * .08);
  c.restore();
  // göz, solungaç, bıyık
  c.fillStyle = '#fff'; c.beginPath(); c.arc(-L * .33, -H * .1, s * 1.5, 0, TAU); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(-L * .34, -H * .1, s * .8, 0, TAU); c.fill();
  c.strokeStyle = 'rgba(0,0,0,.3)'; c.lineWidth = s * .6; c.beginPath(); c.arc(-L * .2, 0, H * .32, -1, 1); c.stroke();
  if (P.pat === 'whisk') { c.strokeStyle = P.b; c.lineWidth = s * .5; c.beginPath(); c.moveTo(-L * .48, H * .05); c.quadraticCurveTo(-L * .65, H * .3 + wig, -L * .7, H * .5); c.moveTo(-L * .46, H * .12); c.quadraticCurveTo(-L * .6, H * .45, -L * .58, H * .7 + wig); c.stroke(); }
  c.restore();
}
fishDraw = function () {
  const F = G.fish, cv = $('fcv'); if (!F || !cv || !F.pf) return; const c = cv.getContext('2d'), W = 200, H = 320, t = G.t;
  const sx = F.shake ? rnd(-F.shake, F.shake) : 0; c.setTransform(1, 0, 0, 1, sx, 0); c.clearRect(-4, 0, W + 8, H);
  const X = 22, Y = 20, CW = 112, CH = 284;
  // çerçeve: ıslak ahşap ve halat
  c.fillStyle = '#2a170a'; c.fillRect(X - 10, Y - 12, CW + 20, CH + 22); c.fillStyle = '#6b4524'; c.fillRect(X - 8, Y - 10, CW + 16, CH + 18);
  c.fillStyle = '#835630'; for (let i = 0; i < CH + 18; i += 7) c.fillRect(X - 8, Y - 10 + i, CW + 16, 2);
  c.fillStyle = '#d8c08a'; for (let i = 0; i < CW + 16; i += 6) c.fillRect(X - 8 + i, Y - 12 + (i % 12 ? 0 : 1), 4, 3);
  // su
  const g = c.createLinearGradient(0, Y, 0, Y + CH); g.addColorStop(0, '#4fb0d8'); g.addColorStop(.35, '#2378a8'); g.addColorStop(1, '#0a2440'); c.fillStyle = g; c.fillRect(X, Y, CW, CH);
  c.save(); c.beginPath(); c.rect(X, Y, CW, CH); c.clip();
  // ışık huzmeleri
  c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 4; i++) { const bx = X + 10 + i * 30 + Math.sin(t * .4 + i) * 8; const lg = c.createLinearGradient(0, Y, 0, Y + CH * .8); lg.addColorStop(0, 'rgba(200,240,255,.16)'); lg.addColorStop(1, 'rgba(200,240,255,0)'); c.fillStyle = lg; c.beginPath(); c.moveTo(bx, Y); c.lineTo(bx + 12, Y); c.lineTo(bx + 34, Y + CH * .8); c.lineTo(bx + 14, Y + CH * .8); c.fill(); }
  c.globalCompositeOperation = 'source-over';
  // yüzey dalgası
  c.fillStyle = 'rgba(255,255,255,.35)'; for (let x = 0; x < CW; x += 2) c.fillRect(X + x, Y + 2 + Math.sin(t * 3 + x * .15) * 1.5, 2, 1);
  // uzak siluetler
  c.fillStyle = 'rgba(5,25,45,.35)'; for (let i = 0; i < 3; i++) { const yy = Y + 60 + i * 70, xx = X + ((t * (6 + i * 3) + i * 50) % (CW + 40)) - 20; c.beginPath(); c.ellipse(xx, yy, 7, 2.5, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(xx + 6, yy); c.lineTo(xx + 10, yy - 3); c.lineTo(xx + 10, yy + 3); c.fill(); }
  // dip: kum, taş, yosun
  c.fillStyle = '#b89a5c'; c.beginPath(); c.moveTo(X, Y + CH); for (let x = 0; x <= CW; x += 8) c.lineTo(X + x, Y + CH - 10 - Math.sin(x * .09) * 4); c.lineTo(X + CW, Y + CH); c.fill();
  c.fillStyle = '#5a5a62'; c.beginPath(); c.ellipse(X + 24, Y + CH - 10, 12, 7, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(X + 88, Y + CH - 8, 9, 5, 0, 0, TAU); c.fill();
  for (let i = 0; i < 7; i++) { const sx2 = X + 6 + i * 16, h = 26 + (i * 13 % 30); c.strokeStyle = i % 2 ? '#2d8a4a' : '#1f6a38'; c.lineWidth = 3; c.beginPath(); c.moveTo(sx2, Y + CH - 6); for (let k = 0; k <= h; k += 4) c.lineTo(sx2 + Math.sin(t * 1.8 + k * .12 + i) * (k * .12), Y + CH - 6 - k); c.stroke(); }
  // arka plan kabarcıkları
  c.fillStyle = 'rgba(220,245,255,.45)'; for (let i = 0; i < 9; i++) { const yy = Y + CH - ((t * (18 + i * 3) + i * 41) % CH), xx = X + 8 + (i * 29 % (CW - 16)) + Math.sin(t * 2 + i) * 3; c.beginPath(); c.arc(xx, yy, 1 + i % 2, 0, TAU); c.fill(); }
  // yakalama çubuğu
  const bh = F.bh * CH, by = Y + CH - (F.by * CH) - bh;
  c.fillStyle = F.in ? 'rgba(110,240,130,.42)' : 'rgba(110,240,130,.2)'; c.fillRect(X + 3, by, CW - 6, bh);
  if (F.in) { c.save(); c.globalCompositeOperation = 'lighter'; c.shadowColor = '#8affa0'; c.shadowBlur = 10; c.strokeStyle = '#a8ffb8'; c.lineWidth = 2; c.strokeRect(X + 4, by + 1, CW - 8, bh - 2); c.restore(); }
  else { c.strokeStyle = 'rgba(160,255,170,.55)'; c.lineWidth = 1.5; c.strokeRect(X + 4, by + 1, CW - 8, bh - 2); }
  // olta ipi ve iğne
  const fy = Y + CH - F.fy * CH, fx = X + CW / 2 + Math.sin(F.t * 1.3) * 10;
  c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1; c.beginPath(); c.moveTo(X + CW / 2, Y); c.quadraticCurveTo(X + CW / 2 + 6, (Y + fy) / 2, fx - F.pf.L * .9, fy - 2); c.stroke();
  // hazine
  if (F.tr && F.tr.on && !F.tr.got) { const ty = Y + CH - F.tr.y * CH, tx = X + 18; c.fillStyle = '#3a200a'; c.fillRect(tx - 9, ty - 7, 18, 14); c.fillStyle = '#c8862a'; c.fillRect(tx - 8, ty - 6, 16, 5); c.fillStyle = '#a06a1e'; c.fillRect(tx - 8, ty, 16, 6); c.fillStyle = '#ffd04a'; c.fillRect(tx - 1, ty - 2, 3, 4);
    c.fillStyle = '#111'; c.fillRect(tx - 10, ty + 9, 20, 3); c.fillStyle = '#ffd04a'; c.fillRect(tx - 10, ty + 9, Math.round(20 * F.tr.p), 3); }
  // balık
  const s = 1.6 + (F.pf.L > 30 ? .1 : 0), wig = Math.sin(t * (F.in ? 22 : 12)) * 2.5;
  if (F.intro > 0) { c.fillStyle = 'rgba(5,20,40,.55)'; c.beginPath(); c.ellipse(fx, fy, F.pf.L * s * .5, F.pf.H * s * .5, 0, 0, TAU); c.fill(); }
  else fishSprite(c, F.pf, fx, fy, s, F.ang, wig, F.vis);
  for (const b of F.bub) { c.fillStyle = b.g ? 'rgba(180,255,240,' + (1 - b.t / 1.4) + ')' : 'rgba(230,250,255,' + (1 - b.t / 1.4) * .8 + ')'; c.beginPath(); c.arc(fx + b.x, Y + CH - b.y * CH, 1.6, 0, TAU); c.fill(); }
  c.restore();
  // ilerleme göstergesi
  const PX = X + CW + 18, PW = 14; c.fillStyle = '#2a170a'; c.fillRect(PX - 3, Y - 3, PW + 6, CH + 6); c.fillStyle = '#0d1a26'; c.fillRect(PX, Y, PW, CH);
  const pr = Math.max(0, Math.min(1, F.prog)), ph = pr * CH, pg = c.createLinearGradient(0, Y + CH, 0, Y); pg.addColorStop(0, '#e8503a'); pg.addColorStop(.4, '#f0c040'); pg.addColorStop(1, '#5ad07a');
  c.save(); c.beginPath(); c.rect(PX, Y + CH - ph, PW, ph); c.clip(); c.fillStyle = pg; c.fillRect(PX, Y, PW, CH); c.restore();
  c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(PX + 2, Y + CH - ph, 3, ph);
  for (let i = 1; i < 4; i++) { c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(PX, Y + CH * i / 4, PW, 1); }
  // makara
  const ry = Y + CH + 4; c.save(); c.translate(PX + PW / 2, Math.min(H - 10, ry)); c.rotate(F.hold ? t * 12 : t * 2); c.fillStyle = '#c8c0b0'; c.beginPath(); c.arc(0, 0, 7, 0, TAU); c.fill(); c.fillStyle = '#6a6050'; c.fillRect(-1, -7, 2, 14); c.fillRect(-7, -1, 14, 2); c.restore();
  // kusursuz işareti
  if (F.perfect && F.intro <= 0) { c.fillStyle = '#3ff0c8'; c.font = 'bold 11px Cinzel,serif'; c.textAlign = 'center'; c.fillText('✦', PX + PW / 2, Y - 6); }
  c.setTransform(1, 0, 0, 1, 0, 0);
};

// ---- sonuç: kusursuz yakalama, boy rekoru, balık rehberi ----
{ const _fe = fishEnd; fishEnd = function (ok, msg) {
  const F = G.fish; if (!F) return _fe.apply(this, arguments);
  const r = _fe.apply(this, arguments);
  if (ok) { try {
    const p = G.p, D = p.fishDex = p.fishDex || {}, first = !D[F.f[0]], e = D[F.f[0]] = D[F.f[0]] || { n: 0, best: 0 }; e.n++;
    const rec = F.cm > e.best && !first; e.best = Math.max(e.best, F.cm);
    let s = F.f[0] + ' · ' + F.cm + ' cm';
    if (F.perfect) { profXp('fish', 4 + F.rar * 3, 'Balıkçılık'); if (Math.random() < .35) { addMat(F.f[0], 1); s += ' · ikinci balık'; } fishMsg('Kusursuz!', 'perf'); s = 'Kusursuz! ' + s; }
    if (first) banner('Yeni tür: ' + F.f[0], (F.pf.tx || '') + ' · ' + F.cm + ' cm');
    else if (rec) txt(F.sp.px, F.sp.py - 48, 'Yeni rekor: ' + F.cm + ' cm', '#ffe27a', 14);
    feed('<b style="color:' + FCOL[F.rar] + '">🐟 ' + s + '</b>', 1); saveGame();
  } catch (e) { console.warn(e); } }
  return r;
}; }
