/* ================= ERKEN OYUN DENGESİ =================
   - Her sınıf ilk ağacının ilk aktif yeteneğiyle başlar (öğrenilmiş ve savaş çubuğunda)
   - Öfke kullanan sınıflar savaşa biraz öfkeyle girer, ilk yetenek ilk turlarda kullanılabilir
   - Sv 1–10 yaratıkları yumuşatıldı (saldırı ve can), yaratık tecrübesi +%25 */
function starterNode(cls) { const T = (TREES[cls] || [])[0]; if (!T) return null; return T.nodes.find(n => n.kind === 'a' && n.tier === 1 && !(n.req || []).length) || T.nodes.find(n => n.kind === 'a'); }
// başlangıç yeteneği seçimi: yeni karakterde (ya da hiç yeteneği olmayan karakterde) ağaç kartları gelir; seçilen ağacın ilk aktif yeteneği verilir
const starterOf = (cls, ti) => { const T = (TREES[cls] || [])[ti]; return T && (T.nodes.find(n => n.kind === 'a' && n.tier === 1 && !(n.req || []).length) || T.nodes.find(n => n.kind === 'a')); };
function grantStarter(p, ti) { const n = starterOf(p.cls, ti); if (!n) return null; p.tree = p.tree || {}; p.tree[n.id] = 1; p.loadout = [n.id].concat((p.loadout || []).filter(x => x !== n.id)).slice(0, SLOTS_N); return n; }
function needStarter(p) { return p && !Object.keys(p.tree || {}).length; }
const ST_COL = ['#ff8a4a', '#6ac8ff', '#ffd24a', '#c88aff', '#7be07b', '#ff6a8a', '#4dffc3', '#9ab8ff', '#ffb070', '#e07bff'];
function starterPick() {
  const p = G.p; if (!needStarter(p) || $('pStarter')) return; const TS = TREES[p.cls] || []; if (!TS.length) return;
  const P = document.createElement('div'); P.id = 'pStarter';
  P.innerHTML = '<div class="st-in"><h2>Yolunu seç</h2><p>' + CLS[p.cls].name + ' olarak ilk yeteneğini hangi yoldan alacaksın? Diğer yolları seviye atladıkça açabilirsin.</p><div class="st-cards">' +
    TS.map((T, i) => { const n = starterOf(p.cls, i); return '<button class="st-card" style="--d:' + (i * .08) + 's;--tc:' + (T.c || ST_COL[i % ST_COL.length]) + '" data-st="' + i + '"><b>' + esc(T.n) + '</b>' + (n ? '<small>' + esc(n.n) + '</small>' : '') + '<i>Seç</i></button>'; }).join('') + '</div></div>';
  $('ui').appendChild(P); requestAnimationFrame(() => P.classList.add('on'));
  P.addEventListener('click', e => { const b = e.target.closest('[data-st]'); if (!b) return; const n = grantStarter(p, +b.dataset.st); b.classList.add('pick'); sfx('magic-holy-1', .6);
    setTimeout(() => { P.classList.add('off'); setTimeout(() => P.remove(), 500); if (n) banner('İlk yeteneğin: ' + n.n, 'Savaş çubuğunda hazır · Yetenekler (K)'); try { buildBar && buildBar(); } catch (e) {} saveGame(); }, 600); });
}
setInterval(() => { try { const p = G.p; if (G.bt && $('pStarter')) $('pStarter').remove(); if (!p || G.scene !== 'play' || G.bt || G.testFast) return; if (typeof DLG !== 'undefined' && DLG) return; if (needStarter(p)) starterPick(); } catch (e) {} }, 700);
const EARLY = L => L >= 10 ? 1 : Math.min(1, .68 + Math.pow(L - 1, 1.3) * .02);
{ const _fs = foeStats; foeStats = function (d, L, elite) { const s = _fs.apply(this, arguments); if (L >= 10 || d.boss) return s; const m = EARLY(L);
  return Object.assign({}, s, { atk: Math.round(s.atk * m), maxHp: Math.round(s.maxHp * (.85 + (1 - .85) * (L - 1) / 9)) }); }; }
{ const _x = xpFor; xpFor = function () { return Math.round(_x.apply(this, arguments) * 1.25); }; }
{ const _sb = startBattle; startBattle = function () { try { const p = G.p; if (p && CLS[p.cls].rage) p.rage = Math.max(p.rage || 0, 20); } catch (e) {} return _sb.apply(this, arguments); }; }
setInterval(() => { try { if ($('pStarter') && G.p) G.p.safeT = Math.max(G.p.safeT || 0, .8); } catch (e) {} }, 300);
