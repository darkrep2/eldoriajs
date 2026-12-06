/* ================= BAŞLANGIÇ VE ÖĞRETİCİ =================
   - "İlk Adımlar": yeni karakterde adım adım rehber kartı (hedefi haritada okla gösterir, her adımda küçük ödül)
   - İlk savaşta yetenek ve hedef seçimini anlatan ipuçları
   - Bir kez çıkan bağlamsal ipuçları: ilk elit, ilk sandık, ilk toplama noktası, ilk seviye, ilk ölüm, ilk mühür, ilk zindan girişi, ilk gece, çanta dolu
   - Ayarlar → Oyun: "İpuçları" açık/kapalı; rehber her an "Geç" ile kapatılabilir */
SAVEF.push('ob', 'hints');
const OB_STEPS = [
  { id: 'move', t: 'Yürü', d: 'Haritada bir yere tıkla ya da W A S D ile yürü.', keys: ['Tık', 'WASD'] },
  { id: 'talk', t: 'Köy büyüğüyle konuş', d: 'Başında sarı ! olan kişiye tıkla. Görevler ondan alınır.', mark: () => { const n = G.npcs.find(x => x.role === 'quest'); return n && { x: n.x, y: n.y, n: n.n }; } },
  { id: 'accept', t: 'İlk görevini al', d: 'Konuşma penceresinde görevin yanındaki "Kabul et" düğmesine bas.' },
  { id: 'fight', t: 'İlk savaşını kazan', d: 'Gri Kurt\'a tıkla. Savaşta önce yeteneğini, sonra hedefini seç.', mark: () => { const p = G.p, w = G.enemies.filter(e => !e.dead && (e.type === 'wolf' || !e.boss) && !e.d.fb).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y))[0]; return w && { x: w.x, y: w.y, n: w.d.n.split(',')[0] }; } },
  { id: 'bag', t: 'Çantana bak', d: 'Karakter panelini aç (C). Düşen eşyaları buradan kuşanırsın; yeşil ok daha iyi olanı gösterir.', keys: ['C'] },
  { id: 'pot', t: 'İksir kullan', d: 'Canın azaldığında Z ile can iksiri iç. Savaşta da sağ alttaki iksirlere tıklayabilirsin.', keys: ['Z'] },
  { id: 'skill', t: 'Yetenek puanını harca', d: 'Seviye atlayınca Yetenekler panelini aç (K) ve bir yetenek öğren. Öğrendiğin yetenek savaş çubuğuna eklenir.', keys: ['K'] },
  { id: 'turn', t: 'Görevini teslim et', d: 'Görev bitince görev verene dön; sarı ? işaretli kişiye tıkla ve ödülünü al.', mark: () => { const p = G.p; for (const id in p.q) if (qReady(id)) { const n = G.npcs.find(x => (x.quests || []).includes(id)); if (n) return { x: n.x, y: n.y, n: n.n }; } return null; } },
  { id: 'map', t: 'Haritayı aç', d: 'M ile bölge haritasını aç: görevler, manzaralar, mühürler ve zindan girişleri orada.', keys: ['M'] }
];
const OB_REW = { move: [20, 0], talk: [30, 0], accept: [30, 0], fight: [60, 'pot'], bag: [40, 0], pot: [40, 'pot'], skill: [80, 0], turn: [100, 0], map: [60, 'item'] };
const obOn = () => { const p = G.p; return p && p.ob && !p.ob.done && !p.ob.skip; };
const obStep = () => OB_STEPS[(G.p.ob || {}).i || 0];
function obDone(id) {
  const p = G.p; if (!obOn()) return; const S = obStep(); if (!S || S.id !== id) { if (S && OB_STEPS.findIndex(x => x.id === id) > p.ob.i) (p.ob.pre = p.ob.pre || {})[id] = 1; return; }
  const R = OB_REW[id] || [20, 0]; p.gold += R[0]; if (R[1] === 'pot') { p.pot = p.pot || {}; p.pot.hp = (p.pot.hp || 0) + 2; } if (R[1] === 'item') giveItem(genItem(Math.max(2, p.lvl + 1), 2, undefined, p.cls));
  feed('<b style="color:#3ff0c8">✔ ' + S.t + '</b> · +' + R[0] + ' altın' + (R[1] === 'pot' ? ' · +2 can iksiri' : R[1] === 'item' ? ' · bir eşya' : ''), 1); sfx('k2:coin', .4);
  p.ob.i++; G.rumorMark = null;
  // önceden yapılmış adımları atla
  while (p.ob.i < OB_STEPS.length && p.ob.pre && p.ob.pre[OB_STEPS[p.ob.i].id]) p.ob.i++;
  if (p.ob.i >= OB_STEPS.length) { p.ob.done = 1; banner('İlk Adımlar tamam!', 'Artık Eldoria seni bekliyor. İpuçları ilk kez karşılaştığın şeylerde çıkmaya devam eder.'); sfx('fanfare-short', .5); }
  obRender(); saveGame();
}
function obRender() {
  let el = $('obCard'); const p = G.p;
  if (!obOn() || G.scene !== 'play' || G.bt) { if (el) el.hidden = true; return; }
  if (!el) { el = document.createElement('div'); el.id = 'obCard'; $('ui').appendChild(el); }
  const S = obStep(); if (!S) { el.hidden = true; return; }
  el.hidden = false; el.innerHTML = '<div class="ob-h"><b>İlk Adımlar</b><small>' + (p.ob.i + 1) + ' / ' + OB_STEPS.length + '</small><button data-act="obskip" title="Rehberi kapat">Geç</button></div><div class="ob-bar"><i style="width:' + (p.ob.i / OB_STEPS.length * 100) + '%"></i></div><h5>' + S.t + '</h5><p>' + S.d + '</p>' + (S.keys ? '<div class="ob-k">' + S.keys.map(k => '<kbd>' + k + '</kbd>').join('') + '</div>' : '');
}
// başlangıç: yeni karakterde rehber açılır
{ const _sg = startGame; startGame = async function (slot) { const r = await _sg.apply(this, arguments); try { const p = G.p; if (slot == null && !p.ob) { p.ob = { i: 0 }; p.hints = {}; G._obM = { x: p.x, y: p.y }; } else if (!p.ob) p.ob = { done: 1 }; obRender(); } catch (e) {} return r; }; }
setInterval(() => { try { obRender(); if (!G.p || G.scene !== 'play' || G.bt) return; if (!obOn()) return; const S = obStep(); if (!S) return;
  if (S.mark && !(typeof DLG !== 'undefined' && DLG)) { const m = S.mark(); if (m) G.rumorMark = { x: m.x, y: m.y, n: m.n, t: 30, tag: 'Hedef' }; }
  const p = G.p; if (S.id === 'move') { G._obM = G._obM || { x: p.x, y: p.y }; if (Math.hypot(p.x - G._obM.x, p.y - G._obM.y) > 260) obDone('move'); }
  if (S.id === 'accept' && Object.keys(p.q).some(id => QS[id] && QS[id].z === G.zi && QS[id].kind !== 'ev')) obDone('accept');
  if (S.id === 'skill' && p.lvl < 2 && Object.keys(p.tree || {}).length) obDone('skill');
} catch (e) {} }, 500);
{ const _on = openNpc; openNpc = function (n) { const r = _on.apply(this, arguments); try { if (n && n.role === 'quest') obDone('talk'); } catch (e) {} return r; }; }
{ const _aq = acceptQ; acceptQ = function () { const r = _aq.apply(this, arguments); obDone('accept'); return r; }; }
{ const _tq = turnQ; turnQ = function () { const r = _tq.apply(this, arguments); obDone('turn'); return r; }; }
{ const _up = usePotMap; usePotMap = function () { const r = _up.apply(this, arguments); obDone('pot'); return r; }; }
{ const _ln = learnNode; learnNode = function () { const r = _ln.apply(this, arguments); if (r) obDone('skill'); return r; }; }
{ const _tp = togglePanel; togglePanel = function (id) { const r = _tp.apply(this, arguments); try { if (id === 'pInv') obDone('bag'); if (id === 'pMap') obDone('map'); if (id === 'pTalents') hintOnce('talents'); } catch (e) {} return r; }; }
{ const _op = openPanel; openPanel = function (id) { const r = _op.apply(this, arguments); try { if (id === 'pInv') obDone('bag'); if (id === 'pMap') obDone('map'); } catch (e) {} return r; }; }
{ const _eb = endBattle; endBattle = async function (r) { const res = await _eb.apply(this, arguments); try { if (r === 'win') obDone('fight'); obRender(); } catch (e) {} return res; }; }
{ const _a = act; act = function (a) { if (a === 'obskip') { askConfirm('Rehberi kapatmak istiyor musun? İpuçları ilk kez karşılaştığın şeylerde yine çıkar.', () => { G.p.ob.skip = 1; G.rumorMark = null; obRender(); saveGame(); }); return; } if (a === 'hintx') { hintClose(); return; } return _a.apply(this, arguments); }; }

// ---- ilk savaş ipuçları ----
const BT_TIPS = [['Sıra sende', 'Saldır (A) ile vur ya da alttaki 1–8 yuvalarından bir yetenek seç. Saldır ücretsizdir ve kaynağını doldurur.'], ['Hedef seç', 'Yeteneği seçtikten sonra vurmak istediğin düşmana tıkla. Düşmanın üstündeki simge sıradaki hamlesini gösterir.'], ['Kaynağını izle', 'Yetenekler Öfke/Mana gibi kaynak harcar. Kaynak azsa düz saldırıyla doldur.']];
setInterval(() => { try { const p = G.p; if (!p || !G.bt || !p.ob || p.ob.skip || !(+SET.hints !== 0)) { const e = $('btTip'); if (e) e.hidden = true; return; }
  p.ob.bt = p.ob.bt || 0; if (p.ob.bt >= BT_TIPS.length) return; let el = $('btTip'); if (!el) { el = document.createElement('div'); el.id = 'btTip'; $('ui').appendChild(el); el.addEventListener('pointerdown', () => { p.ob.bt++; el.hidden = true; }); }
  const T = BT_TIPS[p.ob.bt]; el.hidden = false; el.innerHTML = '<b>' + T[0] + '</b><p>' + T[1] + '</p><small>Anladım ▸</small>';
} catch (e) {} }, 600);

// ---- bağlamsal ipuçları (her biri bir kez) ----
const HINTS = {
  elite: ['Elit yaratık', 'Parıltılı halkası olan yaratıklar elittir: daha güçlüdür ama daha iyi ganimet ve tecrübe verir. Adı griyse sana tecrübe vermez.'],
  chest: ['Sandık', 'Sandıklar kilitlidir; tıklayınca kilit açma oyunu başlar. Altın sandıklar daha iyi ödül verir. Kilit ustası seni geliştirebilir.'],
  node: ['Toplama noktası', 'Maden damarları, otlar ve ağaçlar toplanabilir. Malzemelerle Zanaatkâr\'da eşya, yemek ve iksir yaparsın.'],
  level: ['Seviye atladın', 'Nitelik puanlarını Karakter panelinde (C) dağıt, yetenek puanını Yetenekler panelinde (K) harca.'],
  death: ['Yenildin', 'Kamp ateşinde dirildin. Bir süre Dirilme Hastalığı seni zayıflatır. Daha güçlü düşmanlardan önce seviyeni yükselt, iksir taşı.'],
  seal: ['Kadim mühür', 'Mühür taşlarına tıkla: her biri bir bulmaca. Çözünce altın, tecrübe ve eşya kazanırsın. Görev Günlüğü\'nde Mühür Defteri var.'],
  dungeon: ['Zindan girişi', 'Zindanlarda odalar, tuzaklar ve bir boss var. Girişe tıklayınca zorluk ve ödülleri görürsün.'],
  night: ['Gece çöktü', 'Gece bazı yaratıklar daha saldırgandır ve gece yaratıkları çıkar. Kampta güvendesin.'],
  bagfull: ['Çanta dolu', 'Gereksiz eşyaları tüccara sat ya da demircide parçala. Çanta büyütmek için tüccara bak.'],
  talents: ['Yetenek ağacı', 'Soldan bir ağaç seç; üst sıradaki yetenekleri açtıkça alttakiler açılır. Öğrendiğin aktif yetenekler savaş çubuğuna eklenir.'],
  vista: ['Manzara noktası', 'Yüksek yerlerdeki anıtlara çık: bölgeyi haritada açar ve tecrübe verir.']
};
function hintOnce(k) { const p = G.p; if (!p || +SET.hints === 0 || G.testFast) return; p.hints = p.hints || {}; if (p.hints[k] || !HINTS[k]) return; p.hints[k] = 1;
  let el = $('hintCard'); if (!el) { el = document.createElement('div'); el.id = 'hintCard'; $('ui').appendChild(el); }
  el.innerHTML = '<b>💡 ' + HINTS[k][0] + '</b><p>' + HINTS[k][1] + '</p><button data-act="hintx">Tamam</button>'; el.hidden = false; el.classList.remove('in'); void el.offsetWidth; el.classList.add('in'); clearTimeout(G._hintT); G._hintT = setTimeout(hintClose, 12000); }
function hintClose() { const el = $('hintCard'); if (el) el.hidden = true; }
setInterval(() => { try { const p = G.p; if (!p || G.scene !== 'play' || G.bt || anyPanel()) return; const near = (L, r) => (L || []).find(o => Math.hypot(o.x - p.x, o.y - p.y) < r);
  if (G.enemies.some(e => !e.dead && e.elite && Math.hypot(e.x - p.x, e.y - p.y) < 420)) hintOnce('elite');
  else if (near((G.chests || []).filter(c => !p.opened.includes(c.id)), 300)) hintOnce('chest');
  else if (near(G.nodes, 260)) hintOnce('node');
  else if (near(G.W && G.W.puz, 380)) hintOnce('seal');
  else if (near((G.events || []).filter(e => e.k === 'dgent'), 450)) hintOnce('dungeon');
  else if (near(G.vistas, 450)) hintOnce('vista');
  else if (typeof isNight === 'function' && isNight()) hintOnce('night');
  if (p.bag && p.bag.length >= bagMax(p) - 1) hintOnce('bagfull');
} catch (e) {} }, 1500);
{ const _ax = addXp; addXp = function () { const p = G.p, l0 = p ? p.lvl : 0; const r = _ax.apply(this, arguments); try { if (p && p.lvl > l0) setTimeout(() => hintOnce('level'), 1500); } catch (e) {} return r; }; }
{ const _rs = respawn; respawn = function () { const r = _rs.apply(this, arguments); setTimeout(() => hintOnce('death'), 1200); return r; }; }

// ---- ayar: ipuçları ----
if (SET.hints == null) SET.hints = 1;
{ const _sh = setHTML; setHTML = function () { const h = _sh.apply(this, arguments);
  const row = '<div class="srow"><span>İpuçları ve rehber</span><span class="chips"><button class="chip' + (+SET.hints ? ' sel' : '') + '" data-act="hints:1">Açık</button><button class="chip' + (+SET.hints ? '' : ' sel') + '" data-act="hints:0">Kapalı</button></span></div>';
  return h.replace('<div class="sgrp"><h5>Oyun</h5>', '<div class="sgrp"><h5>Oyun</h5>' + row); }; }
{ const _a = act; act = function (a) { const [k, v] = String(a).split(':'); if (k === 'hints') { SET.hints = +v; try { setSave(); } catch (e) {} if (!+v) { hintClose(); if (G.p && G.p.ob) G.p.ob.skip = 1; obRender(); } openSettings(); return; } return _a.apply(this, arguments); }; }
