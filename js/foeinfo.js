/* ================= HEDEF KARTI (sağ üst) =================
   Savaşta bir birimin üzerine gelince açılır: portre, ad, seviye, tür ve sıra; can çubuğu (vurulunca
   arkasında yavaşça eriyen bir iz bırakır), kalkan, saldırı/savunma/hız, zayıflık ve dirençler, sıradaki
   hamle, bölge yaraları, güçlendirmeler ve zayıflatmalar (kalan turlarıyla), mekanikler ve elit özellikleri.
   Kart hedef değişince bir kez kurulur; sonra yalnız değişen parçalar yenilenir ki can izi akabilsin. */

// sprite tabanından yaratık türü
const FTYPE = { wolf: 'Hayvan', bear: 'Hayvan', boar: 'Hayvan', mudboar: 'Hayvan', deer: 'Hayvan', bat: 'Hayvan', snake: 'Hayvan', rimehound: 'Hayvan',
  spider: 'Böcek', bee: 'Böcek', worm: 'Böcek', worm_s: 'Böcek', ghost: 'Ruh', wight: 'Ölümsüz', slime: 'Balçık', golem: 'Yapı', dragon: 'Ejder',
  eyeball: 'Sapkın', lurker: 'Sapkın', frogman: 'Yarı insan', flower: 'Bitki', pumpking: 'Bitki' };
const ftype = u => u.side === 'p' ? (CLS[u.cls] ? CLS[u.cls].name : 'Yoldaş') : u.d && u.d.L ? 'İnsansı' : (u.d && FTYPE[u.d.b]) || 'Yaratık';
// durumların kısa açıklaması (sayılar savaş motorundaki değerlerle aynı)
const STDESC = { burn: 'Her tur canının %6\'sı kadar yanar', poison: 'Her tur canının %5.5\'i kadar zehirlenir', bleed: 'Her tur canının %5\'i kadar kanar',
  freeze: 'Sırasını kaçırır', stun: 'Sırasını kaçırır', sleep: 'Sırasını kaçırır, vurulunca uyanır', blind: 'Fiziksel saldırıları yarı yarıya ıskalar',
  atkup: 'Hasarı %35 artar', atkdn: 'Hasarı %30 düşer', defup: 'Savunması %40 artar', defdn: 'Savunması %35 düşer', regen: 'Her tur canının %8\'i kadar iyileşir',
  haste: 'Daha sık hamle yapar', slow: 'Daha seyrek hamle yapar', evade: 'Saldırılardan kaçınabilir', taunt: 'Saldırıları üstüne çeker', shield: 'Gelen hasarı emer',
  focus: 'Odak biriktirir', critup: 'Kritik vuruş şansı artar', aoeup: 'Alan hasarı %60 artar', pen: 'Zırhın %45\'ini deler' };
const INTI = { attack: '⚔', skill: '✦', guard: '⛨', heal: '✚', charge: '⚠', summon: '☗' };

function fiBuild(inf, h) {
  const rank = h.boss ? '<em class="fi-rk bs">Boss</em>' : h.elite ? '<em class="fi-rk el">Elit</em>' : h.d && h.d.rare ? '<em class="fi-rk rr">Nadir</em>' : '';
  inf.className = 'fi ' + h.side; inf._u = h;
  inf.innerHTML =
    '<div class="fi-h"><canvas width="56" height="56"></canvas><div class="fi-n"><b style="color:' + (h.side === 'e' ? lvlCol(h.lvl) : '#bfe0ff') + '">' + esc(h.name) + '</b>' +
      '<span>Sv ' + h.lvl + ' · ' + ftype(h) + (h.side === 'e' ? ' · ' + (h.row === 'back' ? 'arka sıra' : 'ön sıra') : '') + rank + '</span></div></div>' +
    '<div class="fi-hp"><i class="g"></i><i class="v"></i><span></span></div><div class="fi-sh" hidden><i></i><span></span></div>' +
    '<div class="fi-stat"></div><div class="fi-dyn"></div>';
  const cv = inf.querySelector('canvas');
  try { if (h.side === 'e') ordPortrait(cv, h); else { const f = charFaceCanvas(h.ch, 56); if (f) cv.getContext('2d').drawImage(f, 0, 0); } } catch (e) {}
  // yeni hedef: kart hafifçe kayarak gelir
  inf.classList.remove('in'); void inf.offsetWidth; inf.classList.add('in');
}
function fiDyn(h) {
  const known = h.side === 'e' ? foeKnown(h) : true; let s = '';
  if (h.side === 'e') {
    const el = (L, cls) => L.map(e => '<span class="fi-el ' + cls + '" style="--c:' + EL[e].c + '">' + (cls === 'w' ? '▲ ' : '▼ ') + EL[e].n + '</span>').join('');
    s += '<div class="fi-row"><small>Zayıf</small><div>' + (known ? el(h.weak, 'w') || '<i class="fi-mt">yok</i>' : '<i class="fi-mt">bilinmiyor · bir kez yen ya da Analiz et</i>') + '</div></div>';
    s += '<div class="fi-row"><small>Dirençli</small><div>' + (known ? el(h.res.concat(h.imm || []), 'r') || '<i class="fi-mt">yok</i>' : '<i class="fi-mt">bilinmiyor</i>') + '</div></div>';
    if (h.charging) s += '<div class="fi-int warn"><b>⚠ Güç topluyor</b><span>Sonraki turda ağır vuracak: savun</span></div>';
    else if (h.intent) { const k = h.intent.kind; s += '<div class="fi-int" style="--c:' + (INTC[k] || '#c8d2ff') + '"><b>' + (INTI[k] || '▸') + ' Sıradaki: ' + INTN[k] + '</b>' + (h.intent.spec && h.intent.spec.n ? '<span>' + esc(h.intent.spec.n) + '</span>' : '') + '</div>'; }
  }
  const rs = regionsOf(h);
  if (rs.length && cnt(h, 'wound')) {
    s += '<div class="fi-sec">Yaralar</div><div class="fi-wd">' + rs.map(r => {
      const n = Math.min(3, cnt(h, 'wound', r)), brk = n >= 3;
      return '<span class="w' + n + (brk ? ' brk' : '') + '"><b>' + (REGN[r] || r) + (brk ? ' kırık' : '') + '</b><i>' + [0, 1, 2].map(j => '<em' + (j < n ? ' class="f"' : '') + '></em>').join('') + '</i>' + (brk && BRKD[r] ? '<small>' + BRKD[r] + '</small>' : '') + '</span>';
    }).join('') + '</div>';
  }
  const ks = Object.keys(h.st || {}), good = ks.filter(k => !BADST.includes(k)), bad = ks.filter(k => BADST.includes(k));
  const chip = k => '<span class="fi-st" style="--c:' + ST[k].c + '" data-tx="' + txa('<div class=ttl>' + ST[k].n + '</div><p>' + (STDESC[k] || '') + '</p>') + '"><i></i>' + ST[k].n + (k === 'focus' && h.fstk ? ' ×' + h.fstk : '') + '<em>' + h.st[k] + '</em></span>';
  if (h.guard) good.unshift('_g');
  if (good.length || bad.length) {
    s += '<div class="fi-sec">Etkiler</div><div class="fi-sts">' +
      good.map(k => k === '_g' ? '<span class="fi-st" style="--c:#6aa8ff"><i></i>Savunmada</span>' : chip(k)).join('') +
      bad.map(k => chip(k).replace('fi-st"', 'fi-st bad"')).join('') + '</div>';
  }
  if (h.side === 'e') {
    if (h.aff) s += '<div class="fi-mech" style="--c:#ffd34d"><b>Elit</b><span>' + affName(h.aff) + '</span></div>';
    for (const m of (h.mech || [])) s += '<div class="fi-mech" style="--c:' + MECH[m].c + '"><b>' + MECH[m].ic + ' ' + MECH[m].n + '</b><span>' + MECH[m].d + '</span></div>';
  }
  return s;
}
{ const _ub = updBattleUI; updBattleUI = function () {
  _ub.apply(this, arguments);
  const bt = G.bt; if (!bt) return; const inf = $('btInfo'), h = bt.hover;
  if (!h || !h.alive) { inf.hidden = true; inf._u = null; return; }
  inf.hidden = false;
  if (inf._u !== h || !inf.querySelector('.fi-hp')) { fiBuild(inf, h); inf._dk = null; inf._hk = null; }
  // can: canlı çubuk hemen iner, iz gecikmeli erir (CSS geçişi)
  const f = Math.max(0, h.hp / h.maxHp) * 100, hk = Math.ceil(h.hp) + '|' + h.maxHp;
  if (inf._hk !== hk) {
    inf._hk = hk; const hp = inf.querySelector('.fi-hp');
    hp.querySelector('.v').style.width = f + '%'; hp.querySelector('.g').style.width = f + '%';
    hp.querySelector('span').textContent = fmtN(Math.ceil(h.hp)) + ' / ' + fmtN(h.maxHp) + '  ·  %' + Math.ceil(f);
    hp.classList.toggle('low', f < 30);
    const sh = inf.querySelector('.fi-sh'); sh.hidden = !(h.shd > 0);
    if (h.shd > 0) { sh.querySelector('i').style.width = (h.shd / h.shdMax * 100) + '%'; sh.querySelector('span').textContent = '🛡 ' + fmtN(h.shd); }
    inf.querySelector('.fi-stat').innerHTML = '<span><small>Saldırı</small>' + fmtN(Math.round(h.atk)) + '</span><span><small>Savunma</small>' + fmtN(Math.round(h.def)) + '</span><span><small>Hız</small>' + (+h.spd).toFixed(0) + '</span>' + (h.attEl && h.attEl !== 'phys' && EL[h.attEl] ? '<span><small>Element</small><b style="color:' + EL[h.attEl].c + '">' + EL[h.attEl].n + '</b></span>' : '');
  }
  const dk = JSON.stringify([h.st, h.guard, h.cnt, h.intent && h.intent.kind, h.intent && h.intent.spec && h.intent.spec.n, h.charging && 1, h.side === 'e' && foeKnown(h), h.shd]);
  if (inf._dk !== dk) { inf._dk = dk; inf.querySelector('.fi-dyn').innerHTML = fiDyn(h); }
}; }
