/* ================= BÖLGE DURUMU KALICILIĞI =================
   Oyun içinde bölge değiştirince ZSTATE (world.js) yaratıkları, yeniden doğma sayaçlarını, toplama düğümlerini,
   balık noktalarını ve olayları zaten saklıyor; ama yalnızca bellekte. Burada aynı durum kayda yazılır:
   oyundan çıkıp girince öldürdüğün yaratıklar ölü, tükettiğin düğümler tükenmiş kalır, sayaçlar geçen sürece göre işler. */
const WS_MAX = 6;   // en son ziyaret edilen 6 bölge saklanır
const wsEnemy = e => ({ t: e.type, x: Math.round(e.hx != null ? e.hx : e.x), y: Math.round(e.hy != null ? e.hy : e.y), l: e.lvl, e: e.elite ? 1 : 0, a: e.aff || undefined });
const wsSkip = e => e.dead || e.duel || e.night || e.inv || e.amb || e.ritual || e.carAmb || (e.d && (e.d.wb || e.d.mimic || e.d.evt));
const wsPack = (K) => ({ t: K.t || 0, en: K.en.filter(e => !wsSkip(e)).map(wsEnemy), resp: (K.resp || []).map(q => ({ type: q.type, x: Math.round(q.x), y: Math.round(q.y), lvl: q.lvl, t: Math.round(q.t) })),
  nodes: (K.nodes || []).map(n => Object.assign({}, n)), fs: (K.fs || []).map(s => Object.assign({}, s)) });
function wsSnapshot() {
  const p = G.p; if (!p || !G.W || G.zi == null) return;
  const W = p.wstate = p.wstate || {};
  W[G.zi] = wsPack({ t: p.play || 0, en: G.enemies || [], resp: G.resp, nodes: G.nodes, fs: G.fspots });
  for (const zi in ZSTATE) W[zi] = wsPack(ZSTATE[zi]);
  const ks = Object.keys(W).sort((a, b) => (W[b].t || 0) - (W[a].t || 0)); for (const k of ks.slice(WS_MAX)) if (+k !== G.zi) delete W[k];
}
{ const _sg = saveGame; saveGame = function () { try { wsSnapshot(); } catch (e) { console.warn(e); } return _sg.apply(this, arguments); }; }
// bölgeye girerken: bellekte durum yoksa kayıttaki durumu kur
{ const _ez = enterZone; enterZone = async function (zi) {
  const p = G.p, fromMem = !!ZSTATE[zi], S = p && p.wstate && p.wstate[zi];
  const r = await _ez.apply(this, arguments);
  try {
    if (!fromMem && S && S.en && S.en.length) {
      const el = Math.max(0, (p.play || 0) - (S.t || 0)), keep = G.enemies.filter(e => e.boss || (e.d && (e.d.fb || e.d.rare || e.d.wb)) || e.night || e.inv);
      const en = S.en.filter(q => EN[q.t] && !(EN[q.t].boss) && !(EN[q.t].fb)).map(q => { const e = makeMapEnemy(q.t, q.x, q.y, q.l, !!q.e); if (q.a) e.aff = q.a; return e; });
      G.enemies = keep.concat(en);
      G.resp = []; for (const q of S.resp || []) { q.t -= el; if (q.t <= 0) { if (EN[q.type]) G.enemies.push(makeMapEnemy(q.type, q.x, q.y, q.lvl)); } else G.resp.push(q); }
      if (S.nodes && S.nodes.length) G.nodes = S.nodes.map(n => { if (n.cd > 0) n.cd = Math.max(0, n.cd - el); return n; });
      if (S.fs && S.fs.length) G.fspots = S.fs.map(s => { if (s.cd > 0) s.cd = Math.max(0, s.cd - el); return s; });
    }
  } catch (e) { console.warn('bölge durumu kurulamadı', e); }
  return r;
}; }
// hava durumu da kayda yazılır: çıkıp girince aynı hava ve süresi kalır
SAVEF.push('wxS');
{ const _sg = saveGame; saveGame = function () { try { if (G.p && G.wx) G.p.wxS = { k: G.wx.k, t: Math.round(G.wx.t), zi: G.zi }; } catch (e) {} return _sg.apply(this, arguments); }; }
setInterval(() => { try { const p = G.p; if (!p || !p.wxS || G.zi == null || G._wxR === G.zi) return; G._wxR = G.zi; if (p.wxS.zi === G.zi && WX[p.wxS.k] && p.wxS.t > 0) G.wx = { k: p.wxS.k, t: p.wxS.t }; } catch (e) {} }, 300);
// ölüm sonrası Dirilme Hastalığı ve ölüm sayacı kayda yazılır: çıkıp girince silinmez
SAVEF.push('deathT', 'deathCount');
