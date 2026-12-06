/* ================= ERKEN OYUN DENGESİ =================
   - Her sınıf ilk ağacının ilk aktif yeteneğiyle başlar (öğrenilmiş ve savaş çubuğunda)
   - Öfke kullanan sınıflar savaşa biraz öfkeyle girer, ilk yetenek ilk turlarda kullanılabilir
   - Sv 1–10 yaratıkları yumuşatıldı (saldırı ve can), yaratık tecrübesi +%25 */
function starterNode(cls) { const T = (TREES[cls] || [])[0]; if (!T) return null; return T.nodes.find(n => n.kind === 'a' && n.tier === 1 && !(n.req || []).length) || T.nodes.find(n => n.kind === 'a'); }
{ const _np = newPlayer; newPlayer = function (cls) { const p = _np.apply(this, arguments);
  try { const n = starterNode(cls); if (n) { p.tree = p.tree || {}; p.tree[n.id] = 1; p.loadout = [n.id]; } } catch (e) {} return p; }; }
// eski kayıtlarda hiç yetenek yoksa başlangıç yeteneği verilir
{ const _rp = restorePlayer; restorePlayer = function () { const p = _rp.apply(this, arguments);
  try { if (!Object.keys(p.tree || {}).length) { const n = starterNode(p.cls); if (n) { p.tree = { [n.id]: 1 }; p.loadout = [n.id]; } } } catch (e) {} return p; }; }
const EARLY = L => L >= 10 ? 1 : Math.min(1, .68 + Math.pow(L - 1, 1.3) * .02);
{ const _fs = foeStats; foeStats = function (d, L, elite) { const s = _fs.apply(this, arguments); if (L >= 10 || d.boss) return s; const m = EARLY(L);
  return Object.assign({}, s, { atk: Math.round(s.atk * m), maxHp: Math.round(s.maxHp * (.85 + (1 - .85) * (L - 1) / 9)) }); }; }
{ const _x = xpFor; xpFor = function () { return Math.round(_x.apply(this, arguments) * 1.25); }; }
{ const _sb = startBattle; startBattle = function () { try { const p = G.p; if (p && CLS[p.cls].rage) p.rage = Math.max(p.rage || 0, 20); } catch (e) {} return _sb.apply(this, arguments); }; }
