/* ================= KOMUTA ÇUBUĞU (savaş) =================
   Yalnız oyuncu tarafından birinin sırası geldiğinde görünür ve o birimin komutlarını gösterir:
   solda kim olduğu ve kaynağı, ortada Saldır / Savun / Eşya / Kaç, sağda 1–8 yetenek yuvası.
   Kahramanın yuvaları yetenek sayfasındaki dizilişten, yoldaşınkiler kendi yeteneklerinden gelir. */
const CMD_KEYS = { a: 'attack', ' ': 'attack', s: 'guard', e: 'items', f: 'flee' };

// sıradaki birimin 8 yuvası: [yetenek, u.skills içindeki sırası]
function cmdSlots(u) {
  if (u.isP) return Array.from({ length: SLOTS_N }, (_, i) => { const id = (G.p.loadout || [])[i], j = u.skills.findIndex(s => s.id === id); return j >= 0 ? [u.skills[j], j] : null; });
  return Array.from({ length: SLOTS_N }, (_, i) => u.skills[i] ? [u.skills[i], i] : null);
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
  const key = (u.uid || (u.uid = Math.random())) + '|' + Math.floor(u.mp) + '|' + JSON.stringify(u.cdl || {}) + '|' + slots.map(x => x && x[0].n).join() + '|' + (t && t.uid) + '|' + (G.p.pot ? Object.values(G.p.pot).join() : '');
  if (el._k === key) return; el._k = key;
  const be = estDmg(u, { pow: 1, el: u.attEl }, t);
  const btn = (a, k, ic, l, tip, dis, cls) => '<button class="cb-act' + (cls ? ' ' + cls : '') + '" data-bact="' + a + '"' + (dis ? ' disabled' : '') + ' data-tx="' + txa(tip) + '">' + icoHTML(ic, 32) + '<b>' + l + '</b><em>' + k + '</em></button>';
  let h = '<div class="cb-who"><canvas width="48" height="48"></canvas><div><b>' + esc(u.full || u.name) + '</b><span class="cb-res"><i style="width:' + Math.round(u.mp / u.maxMp * 100) + '%"></i><small>' + esc(u.res_n || 'Mana') + ' ' + Math.floor(u.mp) + ' / ' + u.maxMp + '</small></span></div></div>';
  h += '<div class="cb-acts">' +
    btn('attack', 'A', STYLE_IC[u.style] || 'attacks/sword-human', 'Saldır', atkTip(u, be, t), false, 'atk') +
    btn('guard', 'S', 'attacks/heater-shield', 'Savun', '<div class=ttl>Savun</div><p>Bu tur alınan hasar yarıya iner.</p>') +
    btn('items', 'E', 'pot_hp', 'Eşya', '<div class=ttl>Eşyalar</div><p>Can, kaynak ve diğer iksirler.</p>') +
    btn('flee', 'F', 'attacks/foot-boot', 'Kaç', bt.boss ? '<p>Bosstan kaçılmaz.</p>' : '<div class=ttl>Kaç</div><p>Savaştan kaçmayı dener.</p>', bt.boss) + '</div>';
  h += '<div class="cb-slots">';
  slots.forEach((x, i) => {
    if (!x) { h += '<div class="sb-slot empty" data-key="' + (i + 1) + '"><em>' + (i + 1) + '</em></div>'; return; }
    const [s, j] = x, cd = cdLeft(u, s), poor = u.mp < (s.cost || 0);
    const tip = '<div class=ttl>' + esc(s.n) + '</div><p>' + esc(s.do ? describeSkill(s) : (s.d || '')) + '</p><div class=tft><span>' + (s.cost || 0) + ' ' + esc(u.res_n || 'Mana') + '</span><span>' + (s.cd ? s.cd + ' tur bekleme' : 'Bekleme yok') + '</span></div>';
    h += '<button class="sb-slot' + (cd || poor ? ' dim' : '') + '" data-key="' + (i + 1) + '" data-bact="sk:' + j + '" data-tx="' + txa(tip) + '"><em>' + (i + 1) + '</em>' + icoHTML(slotIcon(u, s), 40) +
      (s.cost ? '<i class="sb-c">' + s.cost + '</i>' : '') + (cd ? '<i class="sb-cd">' + cd + '</i>' : '') + '</button>';
  });
  h += '</div>';
  el.innerHTML = h; paintIcons(el);
  try { const cv = el.querySelector('.cb-who canvas'), f = charFaceCanvas(u.ch, 48); if (f) cv.getContext('2d').drawImage(f, 0, 0); } catch (e) {}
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
