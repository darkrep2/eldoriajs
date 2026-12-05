/* ================= KOMUTA ÇUBUĞU (savaş) =================
   Yalnız oyuncu tarafından birinin sırası geldiğinde görünür ve o birimin komutlarını gösterir:
   solda Saldır / Savun / Eşya / Kaç, sağda 1–8 yetenek yuvası (kim olduğu ve kaynağı sol alttaki kartlarda).
   Kahramanın yuvaları yetenek sayfasındaki dizilişten, yoldaşınkiler kendi yeteneklerinden gelir. */
const CMD_KEYS = { a: 'attack', ' ': 'attack', s: 'guard', e: 'items', f: 'flee' };

// sıradaki birimin 8 yuvası: [yetenek, u.skills içindeki sırası]
function cmdSlots(u) {
  if (u.isP) return Array.from({ length: SLOTS_N }, (_, i) => { const id = (G.p.loadout || [])[i], j = u.skills.findIndex(s => s.id === id); return j >= 0 ? [u.skills[j], j] : null; });
  return Array.from({ length: SLOTS_N }, (_, i) => u.skills[i] ? [u.skills[i], i] : null);
}
// yuva durumu: cd (bekliyor) > poor (kaynak yetmiyor) > combo (şu hedefe kombo yapar) > ready
function slotState(u, s, t) {
  if (cdLeft(u, s)) return { k: 'cd' };
  if (u.mp < (s.cost || 0)) return { k: 'poor' };
  const c = u.side === 'p' && typeof comboOf === 'function' ? comboOf(u, s, t) : null;
  return c ? { k: 'combo', c } : { k: 'ready' };
}
const slotIcon = (u, s) => u.isP && s.do ? nodeIcon(s) : skillIcon(s, u.style);

function renderCmdBar() {
  const bt = G.bt; let el = $('cmdbar');
  if (!bt) { if (el) el.hidden = true; return; }
  if (!el) { el = document.createElement('div'); el.id = 'cmdbar'; el.className = 'hit'; $('bt').appendChild(el); }
  const u = bt.pending && bt.pending.u;
  const show = !!(u && u.side === 'p' && !bt.targeting && G.menuMode !== 'items');
  el.hidden = !show; if (!show) { el._k = null; return; }
  const t = estTarget(), slots = cmdSlots(u);
  const key = (u.uid || (u.uid = Math.random())) + '|' + Math.floor(u.mp) + '|' + JSON.stringify(u.cdl || {}) + '|' + slots.map(x => x && (x[0].n + slotState(u, x[0], t).k)).join() + '|' + (t && t.uid) + '|' + (G.p.pot ? Object.values(G.p.pot).join() : '');
  if (el._k === key) return; el._k = key;
  const be = estDmg(u, { pow: 1, el: u.attEl }, t);
  const btn = (a, k, ic, l, tip, dis, cls) => '<button class="cb-act' + (cls ? ' ' + cls : '') + '" data-bact="' + a + '"' + (dis ? ' disabled' : '') + ' data-tx="' + txa(tip) + '">' + icoHTML(ic, 26) + '<b>' + l + '</b><em>' + k + '</em></button>';
  let h = '';
  h += '<div class="cb-acts">' +
    btn('attack', 'A', STYLE_IC[u.style] || 'attacks/sword-human', 'Saldır', atkTip(u, be, t), false, 'atk') +
    btn('guard', 'S', 'attacks/heater-shield', 'Savun', '<div class=ttl>Savun</div><p>Bu tur alınan hasar yarıya iner.</p>') +
    btn('items', 'E', 'pot_hp', 'Eşya', '<div class=ttl>Eşyalar</div><p>Can, kaynak ve diğer iksirler.</p>') +
    btn('flee', 'F', 'attacks/foot-boot', 'Kaç', bt.boss ? '<p>Bosstan kaçılmaz.</p>' : '<div class=ttl>Kaç</div><p>Savaştan kaçmayı dener.</p>', bt.boss) + '</div>';
  h += '<div class="cb-slots">';
  slots.forEach((x, i) => {
    if (!x) { h += '<div class="sb-slot empty" data-key="' + (i + 1) + '"><em>' + (i + 1) + '</em></div>'; return; }
    const [s, j] = x, st = slotState(u, s, t), cd = cdLeft(u, s), cost = s.cost || 0, res = esc(u.res_n || 'Mana');
    const why = st.k === 'cd' ? cd + ' tur daha bekliyor' : st.k === 'poor' ? (cost - Math.floor(u.mp)) + ' ' + res + ' daha gerekiyor' : st.k === 'combo' ? 'Kombo: ' + st.c : 'Kullanılabilir';
    const tip = '<div class=ttl>' + esc(s.n) + '</div><p>' + esc(s.do ? describeSkill(s) : (s.d || '')) + '</p><div class=tft><span>' + cost + ' ' + res + '</span><span>' + (s.cd ? s.cd + ' tur bekleme' : 'Bekleme yok') + '</span></div><p class="sb-why ' + st.k + '">' + esc(why) + '</p>';
    h += '<button class="sb-slot ' + st.k + '" data-key="' + (i + 1) + '" data-bact="sk:' + j + '" data-tx="' + txa(tip) + '"><em>' + (i + 1) + '</em>' + icoHTML(slotIcon(u, s), 52) +
      (cost ? '<i class="sb-c">' + cost + '</i>' : '') +
      (st.k === 'poor' ? '<i class="sb-need"><b style="width:' + Math.round(Math.min(1, u.mp / cost) * 100) + '%"></b></i>' : '') +
      (st.k === 'cd' ? '<i class="sb-cd">' + cd + '</i>' : '') + (st.k === 'combo' ? '<i class="sb-k">KOMBO</i>' : '') + '</button>';
  });
  h += '</div>';
  el.innerHTML = h; paintIcons(el);
}
// savaş tuşları: 1–8 yuvalar, A/boşluk saldır, S savun, E eşya, F kaç
function cmdKey(e) {
  const bt = G.bt; if (!bt || !bt.pending || bt.targeting) return;
  const u = bt.pending.u; if (!u || u.side !== 'p') return;
  if (/^[1-8]$/.test(e.key)) { const x = cmdSlots(u)[+e.key - 1]; if (x) onBtAct('sk:' + x[1]); e.preventDefault(); return; }
  const a = CMD_KEYS[e.key.toLowerCase()]; if (a) { if (a === 'flee' && bt.boss) return; onBtAct(a); e.preventDefault(); }
}
// ana menü artık komuta çubuğunda: eski kutu yalnız eşya listesi için açılır
{ const _sm = showMenu; showMenu = function (mode) { _sm.apply(this, arguments); if (mode === 'main') $('btCmd').hidden = true; renderCmdBar(); }; }
setInterval(() => { try { renderCmdBar(); } catch (e) {} }, 120);
