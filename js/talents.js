/* ================= YETENEK SAYFASI (Rün Gecesi) =================
   Tam ekran, aşağı kaydırılır. Üstte ağaç sekmeleri ve kalan puan, ortada seçili ağacın kademeleri,
   sağda seçili düğümün ayrıntısı, altta 8 yuvalı diziliş. */
const TAL_COL = 4, TAL_W = 168, TAL_H = 118;
const TIERN = ['', 'I. kademe', 'II. kademe', 'III. kademe', 'IV. kademe', 'İmza'];
// düğüm ikonu: tam ad varsa o, yoksa aynı ailenin bir üyesi (7Soul seti)
const nodeIcon = n => '7:' + (n.ic && IC7[n.ic] != null ? n.ic : ic7(String(n.ic || (n.kind === 'a' ? 'S_Sword' : 'P_Blue')).replace(/\d+$/, ''), n.id) || ic7('S_Sword', n.id));

function talState(p, n) {
  if (p.tree && p.tree[n.id]) return 'on';
  return canLearn(p, n).ok ? 'can' : 'lock';
}
function renderTalents() {
  const p = G.p, trees = TREES[p.cls] || [];
  if (!trees.length) { $('talBody').innerHTML = '<p class="tl-empty">Bu sınıfın yetenek ağaçları henüz hazır değil.</p>'; return; }
  const T = trees.find(t => t.id === G.talTree) || trees[0]; G.talTree = T.id;
  const sel = T.nodes.find(n => n.id === G.talSel) || null;
  const left = talentPts(p) - talentSpent(p), sp = treeSpent(p, T.id);

  let h = '<header class="tl-top"><h3>Yetenekler</h3><nav class="tl-tabs">';
  for (const t of trees) {
    const s = treeSpent(p, t.id);
    h += '<button class="tl-tab' + (t === T ? ' on' : '') + (s ? ' used' : '') + (t.nodes.length ? '' : ' soon') + '" data-act="ttree:' + t.id + '">' + esc(t.n) + (s ? '<em>' + s + '</em>' : '') + '</button>';
  }
  h += '</nav><div class="tl-pts"><span>Kalan puan</span><b>' + left + '</b></div></header>';

  h += '<div class="tl-main"><section class="tl-tree">';
  h += '<div class="tl-intro"><h4>' + esc(T.n) + '</h4><p>' + esc(T.rule || '') + '</p>' + (T.combo ? '<p class="tl-combo"><b>Örnek zincir</b> ' + esc(T.combo) + '</p>' : '') +
    (sp ? '<button class="tl-reset" data-act="treset:' + T.id + '">Ağacı sıfırla · ' + fmtN(resetCost(p, T.id)) + ' altın</button>' : '') + '</div>';
  if (!T.nodes.length) h += '<p class="tl-empty">Bu ağacın yetenekleri yakında eklenecek.</p>';
  else {
    const rows = Math.max(...T.nodes.map(n => n.pos[1])) + 1, W = TAL_COL * TAL_W, H = rows * TAL_H;
    // kademe başlıkları: her kademenin ilk satırı
    const tierRow = {}; for (const n of T.nodes) tierRow[n.tier] = Math.min(tierRow[n.tier] ?? 99, n.pos[1]);
    h += '<div class="tl-grid" style="width:' + W + 'px;height:' + H + 'px">';
    h += '<svg class="tl-links" width="' + W + '" height="' + H + '" aria-hidden="true">';
    for (const n of T.nodes) for (const r of n.req || []) {
      const m = T.nodes.find(x => x.id === r); if (!m) continue;
      const on = p.tree[n.id] && p.tree[m.id];
      h += '<line x1="' + (m.pos[0] * TAL_W + TAL_W / 2) + '" y1="' + (m.pos[1] * TAL_H + 46) + '" x2="' + (n.pos[0] * TAL_W + TAL_W / 2) + '" y2="' + (n.pos[1] * TAL_H + 20) + '" class="' + (on ? 'on' : '') + '"/>';
    }
    h += '</svg>';
    for (const t in tierRow) {
      const g = TIER_GATE[t], ok = sp >= g;
      h += '<div class="tl-tier' + (ok ? ' ok' : '') + '" style="top:' + (tierRow[t] * TAL_H) + 'px">' + TIERN[t] + (g ? ' · ' + (ok ? 'açık' : 'bu ağaçta ' + g + ' puan gerekir') : '') + '</div>';
    }
    for (const n of T.nodes) {
      const st = talState(p, n);
      h += '<button class="tl-node ' + n.kind + ' ' + st + (n.tier === 5 ? ' sig' : '') + (sel === n ? ' sel' : '') + '" style="left:' + (n.pos[0] * TAL_W) + 'px;top:' + (n.pos[1] * TAL_H) + 'px" data-act="tnode:' + n.id + '">' +
        '<span class="tl-ico">' + icoHTML(nodeIcon(n), 40) + '</span><span class="tl-nm">' + esc(n.n) + '</span><span class="tl-cost">' + nodeCost(n) + '</span></button>';
    }
    h += '</div>';
  }
  h += '</section>';

  // ayrıntı paneli
  h += '<aside class="tl-side">';
  if (!sel) h += '<p class="tl-hint">Bir yeteneğe tıkla: ne yaptığını, nasıl kombo kurduğunu ve bedelini burada görürsün.</p>';
  else {
    const st = talState(p, sel), why = canLearn(p, sel).why;
    h += '<div class="tl-dh"><span class="tl-ico big">' + icoHTML(nodeIcon(sel), 56) + '</span><div><h4>' + esc(sel.n) + '</h4><small>' +
      (sel.kind === 'a' ? 'Aktif' : 'Pasif') + ' · ' + TIERN[sel.tier] + ' · ' + nodeCost(sel) + ' puan' +
      (sel.kind === 'a' ? ' · ' + (sel.rage || 0) + ' Öfke · ' + nodeSkill(sel).cd + ' tur bekleme' : '') + '</small></div></div>';
    h += '<p class="tl-desc">' + esc(describeSkill(sel)) + '</p>';
    if (sel.d) h += '<p class="tl-note">' + esc(sel.d) + '</p>';
    if (sel.combo) h += '<p class="tl-note combo"><b>Kombo</b> ' + esc(sel.combo) + '</p>';
    if (sel.bridge) h += '<p class="tl-note bridge"><b>Köprü</b> ' + esc(sel.bridge) + '</p>';
    if (st === 'on') h += '<p class="tl-ok">Öğrenildi</p>';
    else h += '<button class="tl-learn"' + (st === 'can' ? '' : ' disabled') + ' data-act="tlearn:' + sel.id + '">' + nodeCost(sel) + ' puanla öğren</button>' + (st === 'lock' ? '<p class="tl-why">' + esc(why) + '</p>' : '');
    if (st === 'on' && sel.kind === 'a') {
      h += '<p class="tl-sub">Yuvaya koy</p><div class="tl-pick">';
      for (let i = 0; i < SLOTS_N; i++) h += '<button data-act="tslot:' + i + ':' + sel.id + '"' + ((p.loadout || [])[i] === sel.id ? ' class="on"' : '') + '>' + (i + 1) + '</button>';
      h += '</div>';
    }
  }
  h += '</aside></div>';

  // diziliş şeridi
  h += '<footer class="tl-load"><span>Savaş yuvaları</span>';
  for (let i = 0; i < SLOTS_N; i++) {
    const id = (p.loadout || [])[i], n = id && findNode(p.cls, id);
    h += '<button class="tl-slot' + (n ? ' full' : '') + '" data-act="' + (n ? 'tunslot:' + i : 'tnode:') + '" data-tx="' + (n ? txa(n.n + ' · çıkarmak için tıkla') : 'Boş yuva') + '"><em>' + (i + 1) + '</em>' + (n ? icoHTML(nodeIcon(n), 40) : '') + '</button>';
  }
  h += '</footer>';

  const B = $('talBody'), y = B.scrollTop; B.innerHTML = h; B.scrollTop = y; paintIcons(B);
}
function talAct(k, v, v2) {
  const p = G.p;
  if (k === 'ttree') { G.talTree = v; G.talSel = null; $('talBody').scrollTop = 0; }
  else if (k === 'tnode') { if (v) G.talSel = v; }
  else if (k === 'tlearn') { if (learnNode(p, v)) { sfx('n/virix/Item2A', .5); toast('Öğrenildi: ' + findNode(p.cls, v).n); recalc(p); saveGame(); } }
  else if (k === 'treset') { const c = resetCost(p, v); askConfirm('Bu ağaç sıfırlanacak, puanların geri verilecek · ' + fmtN(c) + ' altın', () => { if (resetTree(p, v)) { toast('Ağaç sıfırlandı'); recalc(p); saveGame(); renderTalents(); } else toast('Yeterli altının yok'); }); return; }
  else if (k === 'tslot') { if (setSlot(p, +v, v2)) { blip(600); saveGame(); } }
  else if (k === 'tunslot') { clearSlot(p, +v); blip(500); saveGame(); }
  renderTalents();
}
// savaşta 1–8: yuvadaki yeteneği kullan
function useSlotKey(i) {
  const bt = G.bt; if (!bt || !bt.pending || bt.targeting || !bt.pending.u.isP) return;
  const id = (G.p.loadout || [])[i], u = bt.pending.u, j = u.skills.findIndex(s => s.id === id);
  if (j >= 0) onBtAct('sk:' + j);
}
// savaş yetenek çubuğu
function renderSkillBar() {
  const bt = G.bt; let el = $('skbar');
  if (!bt) { if (el) el.hidden = true; return; }
  if (!el) { el = document.createElement('div'); el.id = 'skbar'; $('bt').appendChild(el); }
  const u = bt.heroes.find(x => x.isP); if (!u) return;
  const my = bt.pending && bt.pending.u === u && !bt.targeting;
  const key = (G.p.loadout || []).join(',') + '|' + Math.floor(u.mp) + '|' + my + '|' + JSON.stringify(u.cdl || {});
  el.hidden = false; if (el._k === key) return; el._k = key;
  let h = '';
  for (let i = 0; i < SLOTS_N; i++) {
    const id = (G.p.loadout || [])[i], s = u.skills.find(x => x.id === id), j = u.skills.indexOf(s);
    const cd = s ? cdLeft(u, s) : 0, poor = s && u.mp < s.cost;
    h += '<button class="sb-slot' + (s ? '' : ' empty') + (cd || poor || !my ? ' dim' : '') + '" data-key="' + (i + 1) + '"' + (s ? ' data-bact="sk:' + j + '" data-tx="' + txa('<b>' + s.n + '</b><br>' + s.d) + '"' : '') + '><em>' + (i + 1) + '</em>' +
      (s ? icoHTML(nodeIcon(s), 40) + (s.cost ? '<i class="sb-c">' + s.cost + '</i>' : '') + (cd ? '<i class="sb-cd">' + cd + '</i>' : '') : '') + '</button>';
  }
  h += '<div class="sb-rage"><span>' + esc(u.res_n || 'Öfke') + '</span><b>' + Math.floor(u.mp) + '</b></div>';
  el.innerHTML = h; paintIcons(el);
}
setInterval(() => { try { renderSkillBar(); } catch (e) {} }, 150);
