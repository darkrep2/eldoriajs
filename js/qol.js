/* ================= KULLANIM KOLAYLIKLARI =================
   - Dükkân / demirci / meslek pencereleri her açılışta ilk sekmeden başlar
   - Envanterde çöp kutusu: eşyayı ya da malzemeyi ücretsiz at (iki tıkla onay)
   - Balık tutma: sıradan/kaliteli balıklar kolay, efsanevi balıklar zor; balık çizimi piksel sanat
   - Her bölümün açılış seçenekleri ve girişi bölgeye özel */

// ---- sekmeler ilk sayfadan ----
function tabsReset() { G.shopTab = 'al'; G.smithTab = 'bas'; G.crTab = 'alch'; G.bTab = 'ctr'; G.msTab = null; }
{ const _on = openNpc; openNpc = function (n) { try { const P = $('pNpc'); if (!P || !P.classList.contains('open') || G.openNpc !== n) tabsReset(); } catch (e) {} return _on.apply(this, arguments); }; }
{ const _op = openPanel; openPanel = function (id) { try { if (id === 'pProf' && !$('pProf').classList.contains('open')) G.msTab = null; } catch (e) {} return _op.apply(this, arguments); }; }

// ---- çöp kutusu ----
function trashItem(id) { const p = G.p, i = p.bag.findIndex(x => x.id === id); if (i < 0) return false; const it = p.bag[i]; p.bag.splice(i, 1); if (G.selItem && G.selItem.id === id) G.selItem = null; feed('<span style="color:#9a9a9a">🗑 ' + esc(it.name) + ' atıldı</span>'); return true; }
function trashMat(m, n) { const p = G.p, c = p.mats[m] || 0; if (c <= 0) return false; n = Math.min(c, n || c); p.mats[m] -= n; feed('<span style="color:#9a9a9a">🗑 ' + n + ' ' + esc(m) + ' atıldı</span>'); return true; }
{ const _ri = renderInv; renderInv = function () { const r = _ri.apply(this, arguments); try { const p = G.p, s = G.selItem, d = $('detail');
    if (s && s.where === 'bag' && d && !d.hidden) { const A = d.querySelector('.acts'); if (A && !A.querySelector('.trash')) { const ask = G.trashAsk === s.id; A.insertAdjacentHTML('beforeend', '<button class="btn sm trash' + (ask ? ' ask' : '') + '" data-act="trash:' + s.id + '" title="Ücretsiz çöpe at">' + (ask ? 'Emin misin? Sil' : '🗑 Çöpe at') + '</button>'); } }
    if ((G.invTab || 'bag') === 'mat') document.querySelectorAll('#bag .mrow').forEach(e => { if (e.querySelector('.mtrash')) return; const sp = e.querySelector('span'); if (!sp) return; const m = sp.textContent, ask = G.trashAsk === 'm:' + m;
      e.insertAdjacentHTML('beforeend', '<button class="mtrash' + (ask ? ' ask' : '') + '" data-act="trashm:' + encodeURIComponent(m) + '" title="Hepsini ücretsiz çöpe at">' + (ask ? 'Sil?' : '🗑') + '</button>'); });
  } catch (e) {} return r; }; }
{ const _a = act; act = function (a) { const s = String(a), i = s.indexOf(':'), k = i < 0 ? s : s.slice(0, i), v = i < 0 ? '' : s.slice(i + 1);
  if (k === 'trash') { if (G.trashAsk !== v) { G.trashAsk = v; refreshUI(); return; } G.trashAsk = null; if (trashItem(v)) { sfx('k:unequip', .4); saveGame(); } refreshUI(); return; }
  if (k === 'trashm') { const m = decodeURIComponent(v); if (G.trashAsk !== 'm:' + m) { G.trashAsk = 'm:' + m; refreshUI(); return; } G.trashAsk = null; if (trashMat(m)) saveGame(); refreshUI(); return; }
  if (k !== 'trash' && k !== 'trashm' && G.trashAsk && k !== 'sel' && k !== 'selq') G.trashAsk = null;
  return _a.apply(this, arguments); }; }

// ---- balık: nadirliğe göre zorluk ----
const FISH_EASE = [ // [zorluk çarpanı, çubuk, kazanma, kaybetme]
  [.35, 1.4, 1.55, .45], [.55, 1.25, 1.3, .6], [.85, 1.05, 1.05, .9], [1, 1, 1, 1], [1.12, .92, .9, 1.15]];
{ const _fs = fishStart; fishStart = function () { const r = _fs.apply(this, arguments); try { const F = G.fish; if (F) { const E = FISH_EASE[F.rar] || FISH_EASE[2]; F.diff = Math.max(3, F.diff * E[0]); F.bh = Math.min(.5, F.bh * E[1]); F.ease = E; } } catch (e) {} return r; }; }
{ let lastP = null; const _fl = fishLoop; fishLoop = function () { const F = G.fish; if (F && F.ease && F.intro <= 0 && lastP != null) { const dp = F.prog - lastP; if (dp > 0) F.prog = lastP + dp * F.ease[2]; else if (dp < 0) F.prog = lastP + dp * F.ease[3]; } lastP = F ? F.prog : null;
  return _fl.apply(this, arguments); }; }

// ---- balık: piksel sanat çizim ----
const FPX = 2; let _fpxC = null;
{ const _fsp = fishSprite; fishSprite = function (c, P, x, y, s, ang, wig, alpha) {
  try { const S = Math.ceil(Math.max(P.L * s * 1.8, P.H * s * 2.4) / FPX) + 4; if (!_fpxC) _fpxC = document.createElement('canvas'); const o = _fpxC; o.width = o.height = S; const g = o.getContext('2d'); g.clearRect(0, 0, S, S);
    const st = Math.PI / 8; _fsp(g, Object.assign({}, P, { pat: P.pat === 'glow' || P.pat === 'shine' ? 'scale' : P.pat, st: P.st === '#5af0d0' ? '#3ab0a0' : P.st }), S / 2, S / 2, s / FPX, Math.round(ang / st) * st, Math.round(wig / FPX), 1);
    const D = g.getImageData(0, 0, S, S), a = D.data, out = new Uint8ClampedArray(a.length), q = v => Math.round(v / 36) * 36;
    for (let i = 0; i < a.length; i += 4) if (a[i + 3] >= 110) { out[i] = q(a[i]); out[i + 1] = q(a[i + 1]); out[i + 2] = q(a[i + 2]); out[i + 3] = 255; }
    for (let yy = 0; yy < S; yy++) for (let xx = 0; xx < S; xx++) { const i = (yy * S + xx) * 4; if (out[i + 3]) continue; const on = (dx, dy) => { const X = xx + dx, Y = yy + dy; return X >= 0 && Y >= 0 && X < S && Y < S && out[(Y * S + X) * 4 + 3] === 255; };
      if (on(1, 0) || on(-1, 0) || on(0, 1) || on(0, -1)) { out[i] = 18; out[i + 1] = 14; out[i + 2] = 24; out[i + 3] = 254; } }
    D.data.set(out); g.putImageData(D, 0, 0);
    c.save(); c.imageSmoothingEnabled = false; c.globalAlpha = alpha;
    if (P.pat === 'glow' || P.pat === 'shine') { c.globalCompositeOperation = 'lighter'; c.fillStyle = P.pat === 'shine' ? 'rgba(255,200,60,.18)' : 'rgba(170,220,255,.16)'; const R = Math.round(P.L * s * .7 / FPX) * FPX; c.fillRect(Math.round(x - R), Math.round(y - R / 2), R * 2, R); c.globalCompositeOperation = 'source-over'; }
    c.drawImage(o, Math.round(x - S * FPX / 2), Math.round(y - S * FPX / 2), S * FPX, S * FPX); c.restore(); return;
  } catch (e) { return _fsp.apply(this, arguments); } }; }

// ---- bölüm açılışları: bölgeye özel giriş ve seçenekler ----
const STORY_CH = [
  [['Köyü korumak için buradayım.', 'oath'], ['Kurt postu başına ne veriyorsunuz?', 'gold']],
  [['Ormanı ağlardan kurtaracağım.', 'oath'], ['Örümcek avı pahalıya patlar, bilirsin.', 'gold']],
  [['Ursok\'un gözlerindeki kızıllığı söndüreceğim.', 'oath'], ['Bir ayının postu kaç altın eder?', 'gold']],
  [['Ölüleri yeniden yatıracağım.', 'oath'], ['Mezar soymak gibi olmasın; ücretim peşin.', 'gold']],
  [['Halkının gururunu geri getireceğim.', 'oath'], ['Madenlerden pay isterim.', 'gold']],
  [['Kervanlarınız yeniden yürüyecek.', 'oath'], ['Kervan sahipleri iyi öder, değil mi?', 'gold']],
  [['Laneti kaldıracağım.', 'oath'], ['Mezardaki altınlar kimin olacak?', 'gold']],
  [['Bataklığın kaynağını temizleyeceğim.', 'oath'], ['Bu çamura girmenin bir bedeli var.', 'gold']],
  [['Lejyonu burada durduracağız.', 'oath'], ['Paralı askerin bedeli bellidir.', 'gold']],
  [['Geçidi kuzeye açacağım.', 'oath'], ['Geçit açılınca gümrükten payım olsun.', 'gold']],
  [['Kraliçenin kalbini çözeceğim.', 'oath'], ['Buz kesmek de bir zanaat, ücreti var.', 'gold']],
  [['Ymir uyanmayacak, söz.', 'oath'], ['Devin hazinesi bana kalsın.', 'gold']],
  [['O şarkıyı susturacağım.', 'oath'], ['Bir gemi kaptanı ne kadar öder?', 'gold']],
  [['Filoyu sonsuza dek yatıracağım.', 'oath'], ['Batık gemilerin ambarı kimin?', 'gold']],
  [['Tacı kıracağım.', 'oath'], ['Ölümsüz bir kralın hazinesi sonsuzdur herhalde.', 'gold']],
  [['Külü süpürüp göğü açacağım.', 'oath'], ['Volkanın ağzına inmek için iyi bir sebep ver.', 'gold']],
  [['Gökleri kimseye bırakmayacağım.', 'oath'], ['Ejder pulu altından değerlidir.', 'gold']],
  [['Işığı kovandan geri alacağım.', 'oath'], ['Kristallerin bir kısmı bende kalır.', 'gold']],
  [['Gölgeye sırtımı dönmeyeceğim.', 'oath'], ['Karanlıkta çalışana fazla ödenir.', 'gold']],
  [['Ayı serbest bırakacağım.', 'oath'], ['Kurt adam avının fiyatı yüksek.', 'gold']],
  [['Pyrovex\'e yanıldığını göstereceğim.', 'oath'], ['Ejder yuvası hazinesiz olmaz.', 'gold']],
  [['Kapıyı ben tutacağım.', 'oath'], ['Dünyanın sonunda bile ücret ücrettir.', 'gold']],
  [['Sınırın ötesine bakmaya hazırım.', 'oath'], ['Son kıyıya kadar gelmenin bedeli ağır.', 'gold']],
  [['Söz verdim. Sonuna kadar.', 'oath'], ['Yıldızlar kurtulursa bana bir tanesi yeter.', 'gold']]
];
{ const _do = dlgOpen; dlgOpen = function (lines, opt) { if (opt && opt.choices === CHOICES && G._stZi != null && STORY_CH[G._stZi]) opt = Object.assign({}, opt, { choices: STORY_CH[G._stZi] }); return _do.call(this, lines, opt); }; }
{ const _si = storyIntro; storyIntro = function (zi) { const C = STORY[zi]; if (!C) return _si.apply(this, arguments); const saved = C.i, Z = ZONES[zi];
  try { G._stZi = zi; if (zi > 0 && Z && Z.lore) C.i = [['a', Z.name + '. ' + Z.lore]].concat(saved); return _si.apply(this, arguments); } finally { C.i = saved; G._stZi = null; } }; }
