/* ================= YETENEK SAYFASI (Rün Gecesi) =================
   Tam ekran, aşağı kaydırılır. Üstte ağaç sekmeleri ve kalan puan, ortada seçili ağacın kademeleri,
   sağda seçili düğümün ayrıntısı, altta 8 yuvalı diziliş. */
const TAL_COL = 4, TAL_W = 168, TAL_H = 106;
const TIERN = ['', 'I. kademe', 'II. kademe', 'III. kademe', 'IV. kademe', 'İmza'];
// düğüm ikonu: tam ad varsa o, yoksa aynı ailenin bir üyesi (7Soul seti)
const nodeIcon = n => '7:' + (n.ic && IC7[n.ic] != null ? n.ic : ic7(String(n.ic || (n.kind === 'a' ? 'S_Sword' : 'P_Blue')).replace(/\d+$/, ''), n.id || n.n) || ic7('S_Sword', n.id || n.n));

// düğüm durumu: on (öğrenildi) + max (tam) / up (yükseltilebilir); can (öğrenilebilir); lock
function talState(p, n) {
  const lv = nodeLv(p, n.id), ok = canLearn(p, n).ok;
  if (lv) return 'on' + (lv >= nodeMax(n) ? ' max' : ok ? ' up' : '');
  return ok ? 'can' : 'lock';
}
// aktif düğümün seviye noktaları
const lvPips = (lv, max) => '<span class="tl-pips">' + Array.from({ length: max }, (_, i) => '<i' + (i < lv ? ' class="f"' : '') + '></i>').join('') + '</span>';
function renderTalents() {
  const p = G.p, trees = TREES[p.cls] || [];
  if (!trees.length) { $('talBody').innerHTML = '<p class="tl-empty">Bu sınıfın yetenek ağaçları henüz hazır değil.</p>'; return; }
  const T = trees.find(t => t.id === G.talTree) || trees[0]; G.talTree = T.id;
  const sel = T.nodes.find(n => n.id === G.talSel) || null;
  const left = talentPts(p) - talentSpent(p), sp = treeSpent(p, T.id);

  // üst: başlık ve kalan puan; sol: ağaç listesi; orta: ağaç; sağ: ayrıntı (seçim yoksa ağacın kuralı)
  let h = '<header class="tl-top"><h3>Yetenekler</h3><span class="tl-cls">' + esc(CLS[p.cls].name) + ' · ' + trees.length + ' ağaç</span><div class="tl-pts"><span>Kalan puan</span><b>' + left + '</b></div></header>';
  h += '<div class="tl-main"><nav class="tl-list" aria-label="Ağaçlar">';
  for (const t of trees) {
    const s = treeSpent(p, t.id);
    h += '<button class="tl-tab' + (t === T ? ' on' : '') + (s ? ' used' : '') + '" data-act="ttree:' + t.id + '"><span class="tl-ico sm">' + icoHTML(nodeIcon({ ic: t.ic, id: t.id }), 26) + '</span><span class="tl-tn2">' + esc(t.n) + '</span>' + (s ? '<em>' + s + '</em>' : '') + '</button>';
  }
  h += '</nav><section class="tl-tree">';
  const intro = '<div class="tl-intro"><h4>' + esc(T.n) + '</h4><p>' + esc(T.rule || '') + '</p>' + (T.combo ? '<p class="tl-combo"><b>Örnek zincir</b> ' + esc(T.combo) + '</p>' : '') +
    '<p class="tl-spent">Bu ağaca harcanan: <b>' + sp + '</b> puan</p>' +
    (sp ? '<button class="tl-reset" data-act="treset:' + T.id + '">Ağacı sıfırla · ' + fmtN(resetCost(p, T.id)) + ' altın</button>' : '') + '</div>';
  if (!T.nodes.length) h += '<p class="tl-empty">Bu ağacın yetenekleri yakında eklenecek.</p>';
  else {
    const rows = Math.max(...T.nodes.map(n => n.pos[1])) + 1, W = TAL_COL * TAL_W, H = rows * TAL_H + 10;
    // kademe başlıkları: her kademenin ilk satırı
    const tierRow = {}; for (const n of T.nodes) tierRow[n.tier] = Math.min(tierRow[n.tier] ?? 99, n.pos[1]);
    h += '<div class="tl-grid" style="width:' + W + 'px;height:' + H + 'px">';
    h += '<svg class="tl-links" width="' + W + '" height="' + H + '" aria-hidden="true">';
    for (const n of T.nodes) for (const r of n.req || []) {
      const m = T.nodes.find(x => x.id === r); if (!m) continue;
      const on = p.tree[n.id] && p.tree[m.id];
      h += '<line x1="' + (m.pos[0] * TAL_W + TAL_W / 2) + '" y1="' + (m.pos[1] * TAL_H + 86) + '" x2="' + (n.pos[0] * TAL_W + TAL_W / 2) + '" y2="' + (n.pos[1] * TAL_H) + '" class="' + (on ? 'on' : '') + '"/>';
    }
    h += '</svg>';
    const tiers = Object.keys(tierRow).map(Number).sort((a, b) => a - b);
    tiers.forEach((t, i) => {
      const g = TIER_GATE[t], ok = sp >= g, top = tierRow[t] * TAL_H, end = i + 1 < tiers.length ? tierRow[tiers[i + 1]] * TAL_H : H;
      const L = T.nodes.filter(n => n.tier === t), got = L.filter(n => p.tree[n.id]).length;
      h += '<div class="tl-band' + (ok ? ' ok' : '') + (t === 5 ? ' sig' : '') + '" style="top:' + (top - 30) + 'px;height:' + (end - top + 4) + 'px"><span>' + TIERN[t] + ' · ' + got + '/' + L.length +
        (g && !ok ? ' · açılması için bu ağaca ' + g + ' puan harca (şu an ' + sp + ')' : '') + '</span></div>';
    });
    for (const n of T.nodes) {
      const st = talState(p, n), lv = nodeLv(p, n.id), sk = n.kind === 'a' ? playerSkill(p, n) : n;
      h += '<button class="tl-node ' + n.kind + ' ' + st + (n.tier === 5 ? ' sig' : '') + (sel === n ? ' sel' : '') + '" style="left:' + (n.pos[0] * TAL_W) + 'px;top:' + (n.pos[1] * TAL_H) + 'px" data-act="tnode:' + n.id + '" data-tx="' + txa('<div class=ttl>' + esc(n.n) + (n.kind === 'a' ? ' · Sv ' + Math.max(1, lv) + '/' + SK_MAX : '') + '</div><p>' + esc(describeSkill(sk)) + '</p>') + '">' +
        '<span class="tl-ico">' + icoHTML(nodeIcon(n), 40) + '</span><span class="tl-nm">' + esc(n.n) + '</span>' +
        (n.kind === 'a' ? lvPips(lv, SK_MAX) : '') + (lv < nodeMax(n) ? '<span class="tl-cost">' + nodeCost(n) + '</span>' : '') + '</button>';
    }
    h += '</div>';
  }
  h += '</section>';

  // ayrıntı paneli
  h += '<aside class="tl-side">';
  if (!sel) h += intro + '<p class="tl-hint">Bir yeteneğe tıkla: ne yaptığını, nasıl kombo kurduğunu ve bedelini burada görürsün.</p>';
  else {
    const lv = nodeLv(p, sel.id), max = nodeMax(sel), act = sel.kind === 'a', why = canLearn(p, sel).why, ok = canLearn(p, sel).ok;
    const cur = act ? playerSkill(p, sel) : sel, nxt = act && lv < max ? nodeSkill(sel, lv + 1, p.trip && p.trip[sel.id]) : null;
    h += '<div class="tl-dh"><span class="tl-ico big">' + icoHTML(nodeIcon(sel), 56) + '</span><div><h4>' + esc(sel.n) + '</h4><small>' +
      (act ? 'Aktif' : 'Pasif') + ' · ' + TIERN[sel.tier] + (act ? ' · ' + cur.cost + ' ' + CLS[p.cls].res + ' · ' + (cur.cd ? cur.cd + ' tur bekleme' : 'bekleme yok') : '') + '</small></div></div>';
    // seviye
    if (act) h += '<div class="tl-lvrow">' + lvPips(lv, max) + '<span>' + (lv ? 'Seviye ' + lv + ' / ' + max : 'Öğrenilmedi') + (lv ? ' · hasar +%' + Math.round(LV_POW * (lv - 1) * 100) : '') + '</span></div>';
    h += '<p class="tl-desc">' + esc(describeSkill(cur)) + '</p>';
    if (nxt && lv) h += '<p class="tl-next"><b>Seviye ' + (lv + 1) + '</b> ' + esc(describeSkill(nxt)) + '</p>';
    if (sel.d) h += '<p class="tl-note">' + esc(sel.d) + '</p>';
    if (lv >= max) h += '<p class="tl-ok">' + (act ? 'En üst seviyede' : 'Öğrenildi') + '</p>';
    else h += '<button class="tl-learn"' + (ok ? '' : ' disabled') + ' data-act="tlearn:' + sel.id + '">' + (lv ? 'Seviye ' + (lv + 1) + ({ 2: '\'ye' }[lv + 1] || '\'e') + ' yükselt' : 'Öğren') + ' · ' + nodeCost(sel) + ' puan</button>' + (ok ? '' : '<p class="tl-why">' + esc(why) + '</p>');
    // dallar: her basamakta iki seçenekten biri; basamak yetenek o seviyeye gelince açılır
    if (act && sel.trip) {
      h += '<div class="tl-trips"><p class="tl-sub">Dallar</p>';
      sel.trip.forEach((T, i) => {
        const open = lv >= i + 1, pk = tripPick(p, sel.id, i);
        h += '<div class="tl-trow' + (open ? '' : ' lock') + '"><span class="tl-tn">' + (i + 1) + '</span><div class="tl-topts">';
        T.forEach((m, k) => {
          h += '<button class="tl-topt' + (pk === k ? ' on' : '') + '"' + (open ? ' data-act="ttrip:' + sel.id + ':' + i + ':' + k + '"' : ' disabled') + '>' +
            '<span class="tl-tic">' + icoHTML(nodeIcon(m), 28) + '</span><span><b>' + esc(m.n) + '</b><small>' + esc(modText(m, sel)) + '</small></span></button>';
        });
        h += '</div>' + (open ? '' : '<em class="tl-tlock">Seviye ' + (i + 1) + (i === 2 ? '\'te' : '\'de') + ' açılır</em>') + '</div>';
      });
      h += '</div>';
    }
    if (sel.combo) h += '<p class="tl-note combo"><b>Kombo</b> ' + esc(sel.combo) + '</p>';
    if (sel.bridge) h += '<p class="tl-note bridge"><b>Köprü</b> ' + esc(sel.bridge) + '</p>';
    if (lv && act) {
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
function talAct(k, v, v2, v3) {
  const p = G.p;
  if (k === 'ttree') { G.talTree = v; G.talSel = null; $('talBody').scrollTop = 0; }
  else if (k === 'tnode') { if (v) G.talSel = v; }
  else if (k === 'tlearn') { const n = findNode(p.cls, v), was = nodeLv(p, v); if (learnNode(p, v)) { sfx('n/virix/Item2A', .5); toast((was ? n.n + ' · Seviye ' + (was + 1) : 'Öğrenildi: ' + n.n)); recalc(p); saveGame(); } }
  else if (k === 'ttrip') { if (setTrip(p, v, +v2, +v3)) { blip(700); saveGame(); } }
  else if (k === 'treset') { const c = resetCost(p, v); askConfirm('Bu ağaç sıfırlanacak, puanların geri verilecek · ' + fmtN(c) + ' altın', () => { if (resetTree(p, v)) { toast('Ağaç sıfırlandı'); recalc(p); saveGame(); renderTalents(); } else toast('Yeterli altının yok'); }); return; }
  else if (k === 'tslot') { if (setSlot(p, +v, v2)) { blip(600); saveGame(); } }
  else if (k === 'tunslot') { clearSlot(p, +v); blip(500); saveGame(); }
  renderTalents();
}
