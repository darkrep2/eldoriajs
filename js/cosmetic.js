/* ================= PELERİNLER: karakter yaratmada yok, tüccarda görünüm olarak satılır ================= */
const CAPE_SHOP = () => dlOf('cape').slice(0, 2);
const capePrice = k => /tattered/.test(k) ? 4500 : 2500;
{ const _sh = shopHTML; shopHTML = function () {
  const n = G.openNpc || {}, gear = n.role === 'gear', vil = /^vs\d/.test(n.id || ''), p = G.p;
  const tab = G.shopTab || 'al';
  if (gear || vil || !CAPE_SHOP().length) return _sh.apply(this, arguments);
  if (tab === 'pelerin') G.shopTab = 'kanat';
  let h; try { h = _sh.apply(this, arguments); } finally { G.shopTab = tab; }
  if (tab === 'pelerin') h = h.replace('class="tab on" data-act="shoptab:kanat"', 'class="tab" data-act="shoptab:kanat"');
  h = h.replace('data-act="shoptab:kuyruk">Kuyruklar</button>', 'data-act="shoptab:kuyruk">Kuyruklar</button><button class="tab' + (tab === 'pelerin' ? ' on' : '') + '" data-act="shoptab:pelerin">Pelerinler</button>');
  if (tab === 'pelerin') {
    const i = h.indexOf('</div>', h.indexOf('<div class="tabs">')) + 6; setTimeout(paintCapes, 30);
    h = h.slice(0, i) + '<p class="mt">Pelerinler yalnızca görünümdür; gardıroptan rengini değiştirebilirsin.</p><div class="shoplist wingshop">' + CAPE_SHOP().map(k => { const own = (p.wunl || {})[k], pr = capePrice(k);
      return '<div class="shoprow"><canvas class="capeprev" data-k="' + k + '" width="72" height="72"></canvas><div class="sn"><b style="color:#9ad0ff">' + esc(trName(k)) + '</b><small class="mt">Pelerin · yalnızca görünüm</small></div>' + (own ? '<span class="mt">Sahipsin</span>' : '<button class="btn sm" data-act="buycape:' + k + '"' + (p.gold < pr ? ' disabled' : '') + '>' + fmtN(pr) + ' altın</button>') + '</div>'; }).join('') + '</div>';
  }
  return h;
}; }
async function paintCapes() { const p = G.p; for (const cv of document.querySelectorAll('canvas.capeprev')) { const k = cv.dataset.k; try { const L = heroLook(p); L.vis = L.vis.filter(v => !/^x_cape|^cape_/.test(v)); L.vis.push(k); await preloadLook(L);
  await Promise.all(lookVids(L).map(v => IMG[LPCSHEET(v)] && IMG[LPCSHEET(v)].p)); const sp = charSprite(L), c = cv.getContext('2d'); c.imageSmoothingEnabled = false; c.clearRect(0, 0, 72, 72); drawChar(c, sp, 'walk', 0, 0, 36, 68, 1.05, {}); } catch (e) {} } }
{ const _a = act; act = function (a) { const [k, v] = String(a).split(':'); if (k === 'buycape') { const p = G.p, pr = capePrice(v); if (p.gold < pr) { toast('Yeterli altının yok.'); return; }
  p.gold -= pr; p.wunl = p.wunl || {}; p.wunl[v] = 1; p.tmog = p.tmog || {}; p.tmog.cape = { k: v, c: null, n: trName(v) }; sfx('k2:gold', .7); notify('epic', trName(v), 'Gardıroba eklendi ve giyildi'); refreshPlayerSprite(); updHUD(); refreshUI(); saveGame(); return; }
  return _a.apply(this, arguments); }; }
