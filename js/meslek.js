/* ================= MESLEKLER =================
   Toplama: Madencilik, Bitkicilik, Ormancılık, Balıkçılık (dünyada düğüm ve balık noktaları, mini oyunlar professions.js'te)
   Üretim:  Demircilik (silah, zırh, güçlendirme), Mücevhercilik (yüzük, kolye, mücevher), Simya (iksir), Aşçılık (yemek)
   Teşvik:
   - Bölge setleri: her kademenin kendi seti var; 2/4/6 parça giyince set bonusu. Üretilen eşya senin seviyene göre dökülür.
   - Yemek ve iksir ayrı yuvalarda: aynı anda bir yemek ve bir iksir güçlendirmesi taşınır.
   - Sipariş tahtası: her gün 4 iş emri; altın, meslek tecrübesi, usta tarif.
   - Uzmanlık: meslek Sv 10/20/30/40'ta iki yoldan biri seçilir.
   - Tarif rengi (WoW gibi): turuncu/sarı/yeşil/gri — meslek seviyesi tarifin çok üstündeyse tecrübe azalır. */
PROFN.cook = 'Aşçılık';
const MS_CRAFT = ['smith', 'jewel', 'alch', 'cook'], MS_GATH = ['ore', 'herb', 'wood', 'forage', 'fish'];
const MS_MAKE = MS_CRAFT.concat(['wood']); // Ormancılık marangozluk tarifleriyle üretim de yapar
const MS_INFO = {
  smith: { n: 'Demircilik', ic: 'items/anvil', d: 'Kademe setlerinin silah ve zırhlarını döker, güçlendirme taşı ve tılsım yapar.', uses: 'Cevher ve kütük' },
  jewel: { n: 'Mücevhercilik', ic: 'ring_gold', d: 'Setlerin yüzük ve kolyesini işler, mücevher keser.', uses: 'Cevher ve ot' },
  alch: { n: 'Simya', ic: 'pot_hp', d: 'Can, kaynak ve diriliş iksirleri; savaş öncesi güç iksirleri.', uses: 'Ot ve kütük' },
  cook: { n: 'Aşçılık', ic: matIcon('Gölet Sazanı'), d: 'Balık, et ve yabani ürünlerden yemek ve içecek. Yemek ve içecek ayrı yuvalarda, iksirle birlikte üç güçlendirme taşırsın.', uses: 'Balık, et, yabani ürün' },
  ore: { n: 'Madencilik', ic: matIcon('Bakır Cevheri'), d: 'Kayalık yerlerdeki maden damarlarından cevher çıkarırsın. Ara sıra mücevher bulursun.', node: 'Maden Damarı' },
  herb: { n: 'Bitkicilik', ic: matIcon('Gümüşyaprak'), d: 'Çayır ve orman kenarlarında şifalı ot toplarsın. Ara sıra Şans Tozu bulursun.', node: 'Şifalı Ot' },
  wood: { n: 'Ormancılık', ic: matIcon('Meşe Kütüğü'), d: 'Kadim ağaç kütüklerinden odun keser, marangozlukla olta, alet sapı, kamp ateşi ve fıçı yaparsın.', node: 'Kadim Ağaç Kütüğü' },
  forage: { n: 'Toplayıcılık', ic: matIcon('Orman Mantarı'), d: 'Mantar, çalı ve kovanlardan yabani ürün toplarsın: aşçılığın yemek malzemesi.', node: 'Yabani Ürün' },
  fish: { n: 'Balıkçılık', ic: matIcon('Gümüş Alabalık'), d: 'Göl ve kıyılardaki kıpırdayan sularda balık tutarsın. Balıklar aşçılığın ana malzemesidir.', node: 'Balık noktası' },
};
const MS_SET = [{ n: 'Bakır Muhafız', c: '#d8915a' }, { n: 'Demir Lejyon', c: '#a9b8d6' }, { n: 'Mithril Şafak', c: '#7fd8ff' }, { n: 'Adamantit Kale', c: '#b07aff' }, { n: 'Yıldız Demiri', c: '#ffd98a' }];
const MS_SETB = [[2, 'atk', .05, 'saldırı'], [4, 'hp', .08, 'can'], [6, 'crit', 4, 'kritik şansı']];
const MS_SLOTS = { smith: ['weapon', 'offhand', 'helm', 'chest', 'legs', 'boots', 'gloves'], jewel: ['ring', 'amulet'] };
const MS_GEARIC = { weapon: 'w_arming_steel', offhand: 'sh_legion_gold', helm: 'h_horned_steel', chest: 'c_plate_iron', legs: 'l_plate_iron', boots: 'f_boots_black', gloves: 'g_iron', ring: 'ring_gold', amulet: 'items/necklace-stone' };
const msTierLv = t => (t - 1) * 10 + 1;            // tarifin meslek seviyesi
const msTierPL = t => (t - 1) * 18 + 1;            // eşyanın en düşük oyuncu seviyesi

// ---- tarifler ----
const MSR = {};
for (let t = 1; t <= 5; t++) for (const prof of ['smith', 'jewel']) MS_SLOTS[prof].forEach((s, i) => {
  const id = 'g' + t + '_' + s;
  MSR[id] = { id, prof, kind: 'gear', t, s, lv: msTierLv(t) + (prof === 'smith' ? Math.min(i, 6) : i * 3), n: MS_SET[t - 1].n + ' ' + RSLOT[s], cost: Math.round(40 * t * t + 30) };
});
function msGearMats(R) {
  const t = R.t, ore = NODEK.ore.mats[t - 1], wd = NODEK.wood.mats[t - 1], hb = NODEK.herb.mats[t - 1], o = {};
  if (R.prof === 'jewel') { o[ore] = 3 + t; o[hb] = 2 + t; } else if (R.s === 'weapon') { o[ore] = 4 + t * 2; o[wd] = 2 + t; } else { o[ore] = 3 + t * 2; o[wd] = 1 + t; }
  return o;
}
// iksirler, güçlendirme taşları, mücevherler (eski RCP listesi) tüketim tarifi olur
for (const r of RCP) MSR[r[0]] = { id: r[0], prof: r[2], kind: 'use', n: r[1], lv: r[3], mats: r[4], cost: r[5], fn: r[6], d: r[7], ic: r[2] === 'alch' ? 'pot_hp' : r[2] === 'jewel' ? 'n_gem_red' : 'mat_stone' };
// aşçılık: mevcut yemek ve içecek tarifleri (COOKR); pişirme mini oyunla main.js'teki 'cook' eyleminde
COOKR.forEach((R, i) => { MSR['k' + i] = { id: 'k' + i, prof: 'cook', kind: 'cook', idx: i, n: R[0], lv: R[1], mats: R[2], fish: R[3], cost: R[4], d: R[6], drink: R[7] === 'drink', ic: R[7] === 'drink' ? 'pot_vial' : matIcon(Object.keys(R[2])[0] || 'Gölet Sazanı') }; });
// marangozluk: mevcut WOODR tarifleri; üretim main.js'teki 'woodc' eyleminde
for (const R of WOODR) MSR['w_' + R.id] = { id: 'w_' + R.id, prof: 'wood', kind: 'wood', wid: R.id, n: R.n, lv: R.lv, mats: R.m, cost: R.g, d: R.d, ic: matIcon(Object.keys(R.m)[0]) };
// ---- uzmanlık: Sv 10/20/30/40'ta iki yoldan biri ----
const MS_SPEC = {
  smith: [[['save', 'Verimli Döküm', 'Malzemeler %20 azalır'], ['qual', 'Usta Dökümcü', 'Bir üst nadirlik şansı +%15']], [['wpn', 'Silah Ustası', 'Dökülen silahlar %15 daha güçlü'], ['arm', 'Zırh Ustası', 'Dökülen zırhlar %15 daha güçlü']], [['sock', 'Çifte Yuva', 'Dökülen eşyalar +1 mücevher yuvası'], ['setb', 'Set Ustası', 'Set bonusların %30 daha güçlü']], [['order', 'Lonca Ustası', 'Demircilik siparişleri %50 fazla altın'], ['leg', 'Efsane Örsü', '%6 şansla iki nadirlik üstü']]],
  jewel: [[['save', 'Ölçülü Kesim', 'Malzemeler %20 azalır'], ['qual', 'Keskin Göz', 'Bir üst nadirlik şansı +%15']], [['dbl', 'Çifte Kesim', 'Mücevher keserken %30 şansla iki tane'], ['pow', 'Parlak İşçilik', 'Yüzük ve kolyeler %15 daha güçlü']], [['sock', 'Yuva Ustası', 'İşlenen eşyalar +1 mücevher yuvası'], ['setb', 'Takı Takımı', 'Set bonusların %30 daha güçlü']], [['order', 'Kuyumcu Loncası', 'Mücevhercilik siparişleri %50 fazla altın'], ['leg', 'Kraliyet İşi', '%6 şansla iki nadirlik üstü']]],
  alch: [[['save', 'Damıtma', 'Malzemeler %20 azalır'], ['dbl', 'Bereketli Kazan', '%30 şansla çift ürün']], [['pow', 'Yoğun Karışım', 'Güç iksirleri %30 daha güçlü'], ['long', 'Uzun Etki', 'Güç iksirleri %50 daha uzun sürer']], [['dbl2', 'Usta Kazan', '%25 şansla ek bir ürün daha'], ['xp', 'Meraklı Simyacı', 'Simya tecrübesi %50 fazla']], [['order', 'Eczacılar Loncası', 'Simya siparişleri %50 fazla altın'], ['free', 'Simyacı Taşı', '%15 şansla malzeme harcamaz']]],
  cook: [[['save', 'Tutumlu Aşçı', 'Malzemeler %20 azalır'], ['dbl', 'Bol Porsiyon', '%30 şansla çift yemek']], [['pow', 'Usta Şef', 'Yemek ve içecek etkileri %30 daha güçlü'], ['long', 'Doyurucu', 'Yemek ve içecekler %50 daha uzun sürer']], [['xp', 'Meraklı Aşçı', 'Aşçılık tecrübesi %50 fazla'], ['dbl2', 'Ziyafet', '%25 şansla ek bir yemek daha']], [['order', 'Han Ustası', 'Aşçılık siparişleri %50 fazla altın'], ['free', 'Kazan Kalfası', '%15 şansla malzeme harcamaz']]],
  ore: [[['bol', 'Bol Damar', '%30 şansla +1 cevher'], ['xp', 'Hevesli Madenci', 'Madencilik tecrübesi %50 fazla']], [['fast', 'Hızlı Kazma', 'Damarlar %40 daha hızlı yenilenir'], ['rare', 'Mücevher Gözü', 'Mücevher bulma şansı iki katı']], [['tier', 'Derin Damar', '%20 şansla bir üst kademe cevher'], ['gold', 'Altın Damarı', 'Her kazıda biraz altın']], [['bol2', 'Zengin Kazı', 'Her kazıda +1 cevher'], ['order', 'Madenci Loncası', 'Cevher siparişleri %50 fazla altın']]],
  herb: [[['bol', 'Dolu Sepet', '%30 şansla +1 ot'], ['xp', 'Hevesli Bitkici', 'Bitkicilik tecrübesi %50 fazla']], [['fast', 'Hızlı El', 'Otlar %40 daha hızlı yenilenir'], ['rare', 'Şanslı Toplayıcı', 'Şans Tozu bulma şansı iki katı']], [['tier', 'Nadir Kök', '%20 şansla bir üst kademe ot'], ['gold', 'Şifacı Pazarı', 'Her toplamada biraz altın']], [['bol2', 'Bereket', 'Her toplamada +1 ot'], ['order', 'Bitkici Loncası', 'Ot siparişleri %50 fazla altın']]],
  wood: [[['bol', 'Keskin Balta', '%30 şansla +1 kütük'], ['xp', 'Hevesli Oduncu', 'Ormancılık tecrübesi %50 fazla']], [['fast', 'Hızlı Kesim', 'Kütükler %40 daha hızlı yenilenir'], ['rare', 'Reçine Avcısı', 'Kadim Reçine bulma şansı iki katı']], [['tier', 'Kadim Gövde', '%20 şansla bir üst kademe kütük'], ['gold', 'Kereste Pazarı', 'Her kesimde biraz altın']], [['bol2', 'Orman Bereketi', 'Her kesimde +1 kütük'], ['order', 'Oduncu Loncası', 'Kütük siparişleri %50 fazla altın']]],
  forage: [[['bol', 'Dolu Sepet', '%30 şansla +1 ürün'], ['xp', 'Hevesli Toplayıcı', 'Toplayıcılık tecrübesi %50 fazla']], [['fast', 'Hızlı El', 'Yabani ürünler %40 daha hızlı yenilenir'], ['gold', 'Köy Pazarı', 'Her toplamada biraz altın']], [['tier', 'Nadir Bulucu', '%20 şansla bir üst kademe ürün'], ['bol2', 'Bereket', 'Her toplamada +1 ürün']], [['order', 'Toplayıcı Loncası', 'Ürün siparişleri %50 fazla altın'], ['xp2', 'Orman Bilgesi', 'Toplayıcılık tecrübesi %50 daha fazla']]],
  fish: [[['bol', 'Dolu Ağ', '%30 şansla +1 balık'], ['xp', 'Hevesli Balıkçı', 'Balıkçılık tecrübesi %50 fazla']], [['gold', 'Balık Pazarı', 'Her avda biraz altın'], ['rare', 'Derin Sular', 'Avladığın balık %25 şansla bir üst kademe']], [['bol2', 'Bereketli Göl', 'Her avda +1 balık'], ['xp2', 'Sabırlı Olta', 'Balıkçılık tecrübesi %50 daha fazla']], [['order', 'Balıkçı Loncası', 'Balık siparişleri %50 fazla altın'], ['tier', 'Efsane Avcısı', 'Avda %10 şansla nadir balık']]],
};
const MS_SPECLV = [10, 20, 30, 40];
function msData() { const p = G.p; p.ms = p.ms || {}; p.ms.spec = p.ms.spec || {}; p.ms.food = p.ms.food || {}; return p.ms; }
function msHas(prof, k) { const s = msData().spec[prof]; if (!s) return false; return MS_SPEC[prof].some((tier, i) => s[i] != null && tier[s[i]][0] === k); }

// ---- tarif rengi ve tecrübe (WoW gibi) ----
function msColor(R) { const L = profGet(R.prof).lv, d = L - R.lv; return d < 0 ? 'red' : d < 5 ? 'orange' : d < 10 ? 'yellow' : d < 15 ? 'green' : 'gray'; }
const MS_COLC = { red: '#ff4a4a', orange: '#ff9a3a', yellow: '#ffe24a', green: '#5fd06c', gray: '#8e98c4' }, MS_COLX = { orange: 1, yellow: .6, green: .3, gray: 0 };
function msMats(R) {
  const M = Object.assign({}, R.kind === 'gear' ? msGearMats(R) : R.mats);
  if (msHas(R.prof, 'save')) for (const k in M) M[k] = Math.max(1, Math.ceil(M[k] * .8));
  return M;
}
function msCanCraft(p, R) {
  if (R.kind === 'cook') return profGet('cook').lv >= R.lv && cookOk(p, COOKR[R.idx]);
  if (R.kind === 'wood') { const W = WOODR.find(x => x.id === R.wid); if (!W || !W.ok(p) || !W.need(p)) return false; }
  const M = msMats(R); return profGet(R.prof).lv >= R.lv && p.gold >= R.cost && Object.keys(M).every(m => (p.mats[m] || 0) >= M[m]);
}
function msCraftXp(R) { const base = R.kind === 'gear' ? 10 + R.t * 5 : 6 + Math.round(R.lv / 3); return Math.round(base * MS_COLX[msColor(R)] * (msHas(R.prof, 'xp') ? 1.5 : 1)); }

// ---- üretim ----
function msCraft(id, times) {
  const p = G.p, R = MSR[id]; if (!R) return 0; let made = 0;
  if (R.kind === 'cook' || R.kind === 'wood') { if (!msCanCraft(p, R)) return 0; act(R.kind === 'cook' ? 'cook:' + R.idx : 'woodc:' + R.wid); return 1; }
  for (let i = 0; i < (times || 1); i++) {
    if (!msCanCraft(p, R)) break;
    const M = msMats(R);
    if (!(msHas(R.prof, 'free') && Math.random() < .15)) for (const m in M) p.mats[m] -= M[m];
    p.gold -= R.cost;
    let n = 1; if (R.kind !== 'gear') { if (msHas(R.prof, 'dbl') && Math.random() < .3) n++; if (msHas(R.prof, 'dbl2') && Math.random() < .25) n++; }
    for (let k = 0; k < n; k++) msMake(R);
    const xp = msCraftXp(R); if (xp) profXp(R.prof, xp, PROFN[R.prof]);
    dailyAdd('craft', 1); made++;
  }
  if (made) { sfx(R.kind === 'gear' ? 'mace' : 'potion'); recalc(p); refreshUI(); saveGame(); }
  return made;
}
function msMake(R) {
  const p = G.p;
  if (R.kind === 'use') { R.fn(p); return; }
  // ekipman: kademenin seviye aralığında, oyuncu seviyesine göre
  const P = profGet(R.prof), lo = msTierPL(R.t), ilv = Math.max(lo, Math.min(p.lvl + 2, lo + 21));
  const rk = rcpRank(p, R.t, R.s); let rar = rk >= 3 ? 5 : Math.min(5, 1 + Math.floor(R.t / 2) + rk);
  const up = .15 + P.lv * .006 + (msHas(R.prof, 'qual') ? .15 : 0);
  if (Math.random() < up) rar = Math.min(5, rar + 1); if (msHas(R.prof, 'leg') && Math.random() < .06) rar = Math.min(5, rar + 2);
  const it = genItem(ilv, rar, R.s, p.cls);
  const isW = R.s === 'weapon', isJ = R.prof === 'jewel', m = 1.1 + ((isW && msHas('smith', 'wpn')) || (!isW && !isJ && msHas('smith', 'arm')) || (isJ && msHas('jewel', 'pow')) ? .15 : 0);
  for (const k in it.st) if (typeof it.st[k] === 'number') it.st[k] = +(it.st[k] * m).toFixed(it.st[k] % 1 ? 1 : 0);
  it.sock = Math.max(it.sock || 0, 1 + (msHas(R.prof, 'sock') ? 1 : 0)); it.gems = it.gems || [];
  it.set = R.t; it.crafted = 1; it.name = R.n; it.value = Math.round(it.value * 1.2);
  giveItem(it); toast('Döküldü: <span style="color:' + RAR[it.rar].c + '">' + it.name + '</span> (' + RAR[it.rar].n + ')', true);
}
// aşçılık uzmanlığı: yemek/içecek yuvasının gücü ve süresi; çift porsiyon ve tasarruf pişirmeden sonra uygulanır
{ const _ss = slotSet; slotSet = function (sl, k, v, t, n) { return _ss.call(this, sl, k, v * (msHas('cook', 'pow') ? 1.3 : 1), t * (msHas('cook', 'long') ? 1.5 : 1), n); }; }
{ const _dc = doCook; doCook = function (R, q) {
  const p = G.p, before = Object.assign({}, R[2]); const r = _dc.apply(this, arguments);
  if ((msHas('cook', 'dbl') && Math.random() < .3) || (msHas('cook', 'dbl2') && Math.random() < .25)) { p.food[R[0]] = (p.food[R[0]] || 0) + 1; toast('Bol porsiyon: +1 ' + R[0]); }
  if (msHas('cook', 'free') && Math.random() < .15) for (const m in before) p.mats[m] = (p.mats[m] || 0) + before[m];
  else if (msHas('cook', 'save')) for (const m in before) p.mats[m] = (p.mats[m] || 0) + Math.floor(before[m] * .2);
  if (msHas('cook', 'xp')) profXp('cook', 3 + R[1] / 4, 'Aşçılık');
  return r;
}; }
// simya uzmanlığı: güç iksirlerinin etkisi ve süresi
{ const _mb = mapBuff; mapBuff = function (k, v, t, n) { return _mb.call(this, k, v * (msHas('alch', 'pow') ? 1.3 : 1), t * (msHas('alch', 'long') ? 1.5 : 1), n); }; }

// ---- set bonusu ve yemek: değerlere eklenir ----
function msSetCount(p) { const c = {}; for (const s in (p.eq || {})) { const it = p.eq[s]; if (it && typeof it.set === 'number' && MS_SET[it.set - 1]) c[it.set] = (c[it.set] || 0) + 1; } return c; }
{ const _rc = recalc; recalc = function (p) {
  const r = _rc.apply(this, arguments); if (!p || p !== G.p) return r;
  const c = msSetCount(p), mul = msHas('smith', 'setb') || msHas('jewel', 'setb') ? 1.3 : 1;
  for (const t in c) for (const [n, k, v] of MS_SETB) if (c[t] >= n) { const x = v * (1 + .25 * (t - 1)) * mul; if (k === 'atk') p.atk = Math.round(p.atk * (1 + x)); if (k === 'hp') p.maxHp = Math.round(p.maxHp * (1 + x)); if (k === 'crit') p.crit = Math.min(75, p.crit + x); }
  if (p.hp > p.maxHp) p.hp = p.maxHp; return r;
}; }
// ---- toplama uzmanlıkları ----
{ const _gf = gatherFinish; gatherFinish = function (n) {
  const r = _gf.apply(this, arguments), k = n.k, K = NODEK[k], name = K.mats[n.tier - 1], p = G.p; let ex = 0;
  if (msHas(k, 'bol') && Math.random() < .3) ex++; if (msHas(k, 'bol2')) ex++; if (ex) addMat(name, ex);
  if (msHas(k, 'fast')) n.cd *= .6;
  if (msHas(k, 'tier') && n.tier < 5 && Math.random() < .2) { addMat(K.mats[n.tier], 1); toast('+1 ' + K.mats[n.tier]); }
  if (msHas(k, 'rare') && Math.random() < .06) { if (k === 'ore') dropGem(G.Z.lv[1]); else addMat(k === 'herb' ? 'Şans Tozu' : 'Kadim Reçine', 1); }
  if (msHas(k, 'gold')) p.gold += 4 + p.lvl;
  if (msHas(k, 'xp')) profXp(k, 3, PROFN[k]);
  return r;
}; }
{ const _fe = fishEnd; fishEnd = function (ok) {
  const F = G.fish, r = _fe.apply(this, arguments); if (!ok || !F || !F.f) return r; const p = G.p;
  let ex = 0; if (msHas('fish', 'bol') && Math.random() < .3) ex++; if (msHas('fish', 'bol2')) ex++; if (ex) addMat(F.f[0], ex);
  if (msHas('fish', 'rare') && Math.random() < .25) { const up = FISH.find(f => f[1] === F.f[1] + 1); if (up) addMat(up[0], 1); }
  if (msHas('fish', 'tier') && Math.random() < .1) { const up = FISH.filter(f => f[1] >= Math.min(4, F.f[1] + 2)); if (up.length) addMat(pick(up)[0], 1); }
  if (msHas('fish', 'gold')) p.gold += 6 + p.lvl * 2;
  if (msHas('fish', 'xp') || msHas('fish', 'xp2')) profXp('fish', 2 + F.f[1] * 2, 'Balıkçılık');
  return r;
}; }

// ---- sipariş tahtası: her gün 4 iş emri ----
const msDay = () => new Date().toISOString().slice(0, 10);
function msOrders() {
  const D = msData(), day = msDay(), T = nodeTier(); if (D.ord && D.ord.day === day && D.ord.T === T) return D.ord.list;
  let s = [...day].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) + T * 97; const R = () => (s = (s * 16807) % 2147483647) / 2147483647, pk = L => L[Math.floor(R() * L.length)];
  const L = []; const ft = Math.min(4, T - 1 + (R() < .5 ? 0 : 0));
  const kinds = [['ore', () => ({ mat: NODEK.ore.mats[T - 1], n: 6 + Math.floor(R() * 6) })], ['herb', () => ({ mat: NODEK.herb.mats[T - 1], n: 6 + Math.floor(R() * 6) })], ['wood', () => ({ mat: NODEK.wood.mats[T - 1], n: 5 + Math.floor(R() * 5) })],
    ['fish', () => ({ mat: pk(FISH.filter(f => f[1] <= ft)).slice(0, 1)[0], n: 2 + Math.floor(R() * 3) })], ['alch', () => ({ pot: pk(['hp', 'mp', 'cure']), n: 3 + Math.floor(R() * 3) })],
    ['smith', () => ({ mat: 'Güçlendirme Taşı', n: 3 + Math.floor(R() * 4) })], ['cook', () => ({ food: pk(COOKR.filter(r => r[1] <= T * 10))[0], n: 1 + Math.floor(R() * 2) })], ['forage', () => ({ mat: NODEK.forage.mats[Math.min(4, T - 1)], n: 5 + Math.floor(R() * 5) })]];
  const picks = kinds.slice().sort(() => R() - .5).slice(0, 4);
  const who = ['Han Sahibi', 'Kasaba Muhafızı', 'Gezgin Tüccar', 'Lonca Ustası', 'Köy Şifacısı', 'Kervan Reisi'];
  for (const [prof, f] of picks) { const o = Object.assign({ prof, who: pk(who), done: 0 }, f()); o.gold = Math.round((30 + T * 40 + G.p.lvl * 6) * (1 + o.n / 6)); o.xp = 15 + T * 10; o.rcp = (prof === 'smith' || prof === 'ore') && R() < .35; L.push(o); }
  D.ord = { day, T, list: L }; return L;
}
const msNeedTxt = o => o.mat ? o.n + ' × ' + o.mat : o.pot ? o.n + ' × ' + { hp: 'Can İksiri', mp: 'Kaynak İksiri', cure: 'Panzehir' }[o.pot] : o.n + ' × ' + o.food;
const msHave = o => { const p = G.p; return o.mat ? p.mats[o.mat] || 0 : o.pot ? p.pot[o.pot] || 0 : (p.food || {})[o.food] || 0; };
function msDeliver(i) {
  const p = G.p, o = msOrders()[i]; if (!o || o.done || msHave(o) < o.n) return;
  if (o.mat) p.mats[o.mat] -= o.n; else if (o.pot) p.pot[o.pot] -= o.n; else p.food[o.food] -= o.n;
  o.done = 1; const g = Math.round(o.gold * (msHas(o.prof, 'order') ? 1.5 : 1)); p.gold += g; profXp(o.prof, o.xp, PROFN[o.prof]);
  let extra = '';
  if (o.rcp) { const t = nodeTier(), sl = pick(MS_SLOTS.smith.concat(MS_SLOTS.jewel)), id = 'm' + t + '_' + sl; p.rcp = p.rcp || {}; if (!p.rcp[id]) { p.rcp[id] = 1; extra = ' · Usta tarif: ' + MS_SET[t - 1].n + ' ' + RSLOT[sl]; } }
  banner('Sipariş teslim edildi', '+' + fmtN(g) + ' altın · +' + o.xp + ' ' + PROFN[o.prof] + ' tecrübesi' + extra); sfx('gold'); dailyAdd('craft', 1); refreshUI(); saveGame();
}

// ================= MESLEK SAYFASI =================
const msIco = (ic, s) => icoHTML(ic, s || 30);
function msRender() {
  const B = $('profBody'); if (!B || !G.p) return; const p = G.p, D = msData();
  const sel = G.msSel || 'smith', P = profGet(sel), I = MS_INFO[sel], craft = MS_MAKE.includes(sel), gath = MS_GATH.includes(sel), tab = G.msTab === 'ord' || G.msTab === 'spec' || (G.msTab === 'rcp' && MS_SLOTS[sel]) ? G.msTab : G.msTab === 'info' && gath ? 'info' : craft ? 'make' : 'info';
  const bar = k => { const Q = profGet(k), need = Q.lv * 12; return '<i class="ms-xp"><i style="width:' + Math.min(100, Q.xp / need * 100) + '%"></i></i>'; };
  let h = '<header class="tl-top"><h3>Meslekler</h3><span class="tl-cls">' + fmtN(p.gold) + ' altın · bugün ' + msOrders().filter(o => !o.done).length + ' açık sipariş</span><div class="ms-prep">' + msPrepHTML() + '</div></header>';
  h += '<div class="tl-main"><nav class="tl-list" aria-label="Meslekler"><small class="ms-grp">Üretim</small>';
  for (const k of MS_CRAFT.concat(['|']).concat(MS_GATH)) {
    if (k === '|') { h += '<small class="ms-grp">Toplama</small>'; continue; }
    const Q = profGet(k), spP = msSpecFree(k);
    h += '<button class="tl-tab' + (k === sel ? ' on' : '') + '" data-act="msp:' + k + '"><span class="tl-ico sm">' + msIco(MS_INFO[k].ic, 26) + '</span><span class="tl-tn2">' + MS_INFO[k].n + bar(k) + '</span><em>' + Q.lv + '</em>' + (spP ? '<b class="ms-dot" title="Seçilmemiş uzmanlık">!</b>' : '') + '</button>';
  }
  h += '</nav><section class="ms-mid"><div class="ms-head"><span class="tl-ico">' + msIco(I.ic, 40) + '</span><div><h4>' + I.n + ' <small>Sv ' + P.lv + ' / 50</small></h4><p>' + I.d + '</p></div></div><nav class="ms-tabs">';
  const tabs = (craft ? [['make', 'Üret']] : []).concat(MS_SLOTS[sel] ? [['rcp', 'Tarif Dükkânı']] : []).concat(gath ? [['info', 'Nasıl toplanır']] : []).concat([['ord', 'Siparişler'], ['spec', 'Uzmanlık']]);
  for (const [k, n] of tabs) h += '<button class="ms-tab' + (tab === k ? ' on' : '') + '" data-act="mst:' + k + '">' + n + (k === 'spec' && msSpecFree(sel) ? ' <b class="ms-dot">!</b>' : '') + '</button>';
  h += '</nav>';
  const T = tab;
  if (T === 'make') h += msMakeHTML(sel); else if (T === 'rcp') h += rcpShopHTML(); else if (T === 'ord') h += msOrdHTML(); else if (T === 'spec') h += msSpecHTML(sel); else h += msInfoHTML(sel);
  h += '</section><aside class="tl-side ms-side">' + msSideHTML(sel, T) + '</aside></div>';
  B.innerHTML = h;
}
function msPrepHTML() {
  const p = G.p, ch = (b, ic, none) => '<span class="ms-chip' + (b ? ' on' : '') + '">' + ic + ' ' + (b ? b.n + ' · ' + Math.ceil(b.t / 60) + ' dk' : none) + '</span>';
  return ch(p.fbuf, '🍲', 'Yemek yok') + ch(p.dbuf, '🍺', 'İçecek yok') + ch(p.buff, '⚗', 'İksir yok');
}
function msMakeHTML(prof) {
  const p = G.p, L = Object.values(MSR).filter(R => R.prof === prof); let h = '';
  const groups = prof === 'smith' || prof === 'jewel' ? [1, 2, 3, 4, 5].map(t => [MS_SET[t - 1].n + ' seti · Kademe ' + t, L.filter(R => R.t === t), t]).concat([['Malzeme ve araçlar', L.filter(R => R.kind === 'use'), 0]]) : prof === 'cook' ? [['Yemekler', L.filter(R => !R.drink), 0], ['İçecekler', L.filter(R => R.drink), 0]] : prof === 'wood' ? [['Marangozluk', L.filter(R => { const W = WOODR.find(x => x.id === R.wid); return W && W.ok(p) && W.need(p); }), 0]] : [['İksirler', L, 0]];
  for (const [title, rs, t] of groups) {
    if (!rs.length) continue; const lock = t && profGet(prof).lv < msTierLv(t) - 0;
    h += '<h5 class="ms-gh"' + (t ? ' style="--sc:' + MS_SET[t - 1].c + '"' : '') + '>' + title + (t ? '<small>Meslek Sv ' + msTierLv(t) + ' · eşya Sv ' + msTierPL(t) + '–' + (msTierPL(t) + 21) + (t > nodeTier() ? ' · malzemesi ileri bölgelerde' : '') + '</small>' : '') + '</h5><div class="ms-grid">';
    for (const R of rs) {
      const col = msColor(R), ok = msCanCraft(p, R), cnt = R.kind === 'cook' ? (p.food || {})[R.n] || 0 : 0;
      const ic = R.kind === 'gear' ? MS_GEARIC[R.s] : R.ic, master = R.kind === 'gear' && rcpRank(p, R.t, R.s);
      h += '<button class="ms-r' + (G.msR === R.id ? ' sel' : '') + (ok ? ' ok' : '') + (col === 'red' ? ' lock' : '') + '" data-act="msr:' + R.id + '" style="--rc:' + MS_COLC[col] + '">' + msIco(ic, 30) + '<span><b>' + (master ? '<i style="color:' + RCP_RANK[master][1] + ';font-style:normal">' + '★'.repeat(master) + '</i> ' : '') + (R.kind === 'gear' ? RSLOT[R.s] : R.n) + '</b><small>Sv ' + R.lv + (cnt ? ' · sende ' + cnt : '') + '</small></span></button>';
    }
    h += '</div>';
  }
  return h;
}
function msSideHTML(prof, T) {
  const p = G.p;
  if (T === 'make') {
    const R = MSR[G.msR] && MSR[G.msR].prof === prof ? MSR[G.msR] : null;
    if (!R) return '<p class="tl-hint">Bir tarif seç. Tarifin rengi meslek seviyene göre ne kadar tecrübe verdiğini gösterir: <b style="color:' + MS_COLC.orange + '">turuncu</b> en çok, <b style="color:' + MS_COLC.yellow + '">sarı</b>, <b style="color:' + MS_COLC.green + '">yeşil</b> az, <b style="color:' + MS_COLC.gray + '">gri</b> hiç vermez.</p>' + msSetHTML();
    const M = msMats(R), ok = msCanCraft(p, R), col = msColor(R), xp = msCraftXp(R);
    let h = '<div class="tl-dh"><span class="tl-ico big">' + msIco(R.kind === 'gear' ? MS_GEARIC[R.s] : R.ic, 56) + '</span><div><h4 style="color:' + MS_COLC[col] + '">' + R.n + '</h4><small>' + PROFN[R.prof] + ' Sv ' + R.lv + ' · ' + (xp ? '+' + xp + ' tecrübe' : 'tecrübe vermez') + '</small></div></div>';
    if (R.kind === 'gear') {
      const lo = msTierPL(R.t), ilv = Math.max(lo, Math.min(p.lvl + 2, lo + 21)), master = rcpRank(p, R.t, R.s), base = master >= 3 ? 5 : Math.min(5, 1 + Math.floor(R.t / 2) + master);
      h += '<p class="tl-desc">Eşya seviyesi <b>' + ilv + '</b> · en az <b style="color:' + RAR[base].c + '">' + RAR[base].n + '</b> · statlar +%10 · ' + (1 + (msHas(R.prof, 'sock') ? 1 : 0)) + ' mücevher yuvası.</p>';
      h += '<p class="tl-note"><b>' + MS_SET[R.t - 1].n + ' seti</b> ' + MS_SETB.map(([n, k, v, w]) => n + ' parça: +' + (k === 'crit' ? Math.round(v * (1 + .25 * (R.t - 1))) : '%' + Math.round(v * (1 + .25 * (R.t - 1)) * 100)) + ' ' + w).join(' · ') + '</p>';
      h += master ? '<p class="tl-next" style="color:' + RCP_RANK[master][1] + '">' + RCP_RANK[master][0] + ' tarif biliniyor</p>' : '<p class="tl-next">Usta tarifler bir üst nadirlik verir: Tarif Dükkânından alınır; sandıklardan, nadir yaratıklardan ve bosslardan düşer.</p>';
    } else h += '<p class="tl-desc">' + R.d + (R.kind === 'cook' ? ' · ' + (R.drink ? 'İçecek yuvası' : 'Yemek yuvası') : '') + '</p>';
    if (R.fish) { const [a, b, n] = R.fish, hv = fishHave(p, a, b); h += '<div class="ms-mats"><div class="' + (hv >= n ? 'ok' : 'dn') + '"><span>' + (a === b ? FRAR[a] : FRAR[a] + '+') + ' balık</span><b>' + hv + ' / ' + n + '</b></div></div>'; }
    h += '<div class="ms-mats">' + Object.keys(M).map(m => { const hv = p.mats[m] || 0; const src = matSrcTxt(m); return '<div class="' + (hv >= M[m] ? 'ok' : 'dn') + '"' + (src ? ' title="' + esc(src) + '"' : '') + '>' + msIco(matIcon(m), 22) + '<span>' + m + (src ? '<small class="ms-src">' + esc(src) + '</small>' : '') + '</span><b>' + hv + ' / ' + M[m] + '</b></div>'; }).join('') + '<div class="' + (p.gold >= R.cost ? 'ok' : 'dn') + '"><span>Altın</span><b>' + fmtN(R.cost) + '</b></div></div>';
    if (profGet(R.prof).lv < R.lv) h += '<p class="tl-why">' + PROFN[R.prof] + ' Sv ' + R.lv + ' gerekli (şu an ' + profGet(R.prof).lv + ')</p>';
    h += '<div class="ms-acts"><button class="tl-learn" data-act="msc:' + R.id + ':1"' + (ok ? '' : ' disabled') + '>Üret</button>' + (R.kind === 'use' ? '<button class="tl-learn ghost" data-act="msc:' + R.id + ':5"' + (ok ? '' : ' disabled') + '>×5</button>' : '') + '</div>';
    if (R.kind === 'cook' && (p.food || {})[R.n] > 0) h += '<button class="tl-learn eat" data-act="mse:' + R.n + '">' + (R.drink ? 'İç' : 'Ye') + ' (' + p.food[R.n] + ')</button>';
    if (R.kind === 'cook') h += '<p class="tl-next">Pişirirken kısa bir mini oyun açılır; kusursuz pişirirsen iki porsiyon çıkar.</p>';
    return h;
  }
  if (T === 'spec') return '<p class="tl-hint">Meslek seviyen 10, 20, 30 ve 40\'a ulaştıkça iki yoldan birini seçersin. Seçim kalıcıdır ama 500 altın karşılığında o basamağı yeniden seçebilirsin.</p>';
  if (T === 'ord') return '<p class="tl-hint">Sipariş tahtası her gün yenilenir; içerik bulunduğun bölgenin kademesine göre değişir. Malzemeyi topla ya da üret, teslim et: altın, meslek tecrübesi ve bazen <b>usta tarif</b> kazanırsın.</p>' + msFoodListHTML();
  return msFoodListHTML() + msSetHTML();
}
function msFoodListHTML() {
  const F = G.p.food || {}, ks = Object.keys(F).filter(k => F[k] > 0 && foodR(k)); if (!ks.length) return '';
  return '<h5 class="ms-gh">Yemek çantası</h5>' + ks.map(k => { const R = foodR(k), dr = R[7] === 'drink'; return '<div class="ms-food"><span>' + (dr ? '🍺 ' : '🍲 ') + k + ' ×' + F[k] + '</span><small>' + R[6] + '</small><button class="tl-learn eat" data-act="mse:' + k + '">' + (dr ? 'İç' : 'Ye') + '</button></div>'; }).join('');
}
function msSetHTML() {
  const c = msSetCount(G.p), ks = Object.keys(c); if (!ks.length) return '<p class="tl-note"><b>Setler</b> Aynı kademenin set parçalarını giydikçe 2, 4 ve 6 parçada bonus kazanırsın.</p>';
  return '<h5 class="ms-gh">Giydiğin setler</h5>' + ks.map(t => '<p class="tl-note" style="--sc:' + MS_SET[t - 1].c + '"><b style="color:' + MS_SET[t - 1].c + '">' + MS_SET[t - 1].n + ' ' + c[t] + '/9</b> ' + MS_SETB.map(([n, k, v, w]) => '<span class="' + (c[t] >= n ? 'on' : 'off') + '">' + n + ': ' + w + '</span>').join(' · ') + '</p>').join('');
}
function msOrdHTML() {
  const L = msOrders(); let h = '<div class="ms-ords">';
  L.forEach((o, i) => { const hv = msHave(o), ok = hv >= o.n && !o.done;
    h += '<div class="ms-ord' + (o.done ? ' done' : ok ? ' ok' : '') + '"><span class="tl-ico">' + msIco(MS_INFO[o.prof].ic, 34) + '</span><div><b>' + o.who + '</b><small>' + MS_INFO[o.prof].n + ' siparişi</small><p>' + msNeedTxt(o) + ' <em>(' + Math.min(hv, o.n) + '/' + o.n + ')</em></p><small class="ms-rw">' + fmtN(Math.round(o.gold * (msHas(o.prof, 'order') ? 1.5 : 1))) + ' altın · +' + o.xp + ' tecrübe' + (o.rcp ? ' · usta tarif' : '') + '</small></div>' +
      (o.done ? '<span class="ms-done">Teslim edildi</span>' : '<button class="tl-learn" data-act="mso:' + i + '"' + (ok ? '' : ' disabled') + '>Teslim et</button>') + '</div>'; });
  return h + '</div>';
}
function msSpecFree(prof) { const s = msData().spec[prof] || {}, L = profGet(prof).lv; return MS_SPECLV.some((lv, i) => L >= lv && s[i] == null); }
function msSpecHTML(prof) {
  const s = msData().spec[prof] || {}, L = profGet(prof).lv; let h = '<div class="ms-spec">';
  MS_SPEC[prof].forEach((tier, i) => { const lv = MS_SPECLV[i], open = L >= lv;
    h += '<div class="ms-srow' + (open ? '' : ' lock') + '"><span class="tl-tn">' + lv + '</span><div class="tl-topts">' + tier.map((o, k) => '<button class="tl-topt' + (s[i] === k ? ' on' : '') + '" data-act="mss:' + prof + ':' + i + ':' + k + '"' + (open ? '' : ' disabled') + '><span><b>' + o[1] + '</b><small>' + o[2] + '</small></span></button>').join('') + '</div></div>'; });
  return h + '</div>';
}
function msInfoHTML(k) {
  const T = nodeTier(), P = profGet(k), I = MS_INFO[k];
  const mats = k === 'fish' ? FISH.filter(f => f[1] <= 4).map(f => [f[0], f[1] + 1]) : NODEK[k].mats.map((m, i) => [m, i + 1]);
  let h = '<p class="ms-p">' + I.node + ' haritada ' + (k === 'fish' ? 'su kenarlarındaki halkalarda' : 'ikonuyla') + ' görünür; üstüne gidip etkileşime geç. Her toplama meslek tecrübesi verir, seviye arttıkça fazladan ürün şansın artar.</p><h5 class="ms-gh">Kademeler</h5><div class="ms-grid">';
  for (const [m, t] of mats) h += '<div class="ms-r' + (t > T ? ' lock' : '') + '" style="--rc:' + (t <= T ? '#5fd06c' : '#8e98c4') + '">' + msIco(matIcon(m), 28) + '<span><b>' + m + '</b><small>Kademe ' + t + (t > T ? ' · ileri bölgelerde' : ' · bu bölgede') + ' · sende ' + (G.p.mats[m] || 0) + '</small></span></div>';
  h += '</div><p class="ms-p">Kullanıldığı meslekler: ' + MS_CRAFT.filter(c => (c === 'smith' && (k === 'ore' || k === 'wood')) || (c === 'jewel' && (k === 'ore' || k === 'herb')) || (c === 'alch' && (k === 'herb' || k === 'wood')) || (c === 'cook' && (k === 'fish' || k === 'herb' || k === 'forage'))).map(c => MS_INFO[c].n).join(', ') + '.</p>';
  return h;
}
function msAct(k, v, v2, v3) {
  if (k === 'msp') { G.msSel = v; G.msR = null; if (!MS_MAKE.includes(v) && G.msTab === 'make') G.msTab = 'info'; if (!MS_GATH.includes(v) && G.msTab === 'info') G.msTab = 'make'; }
  else if (k === 'mst') G.msTab = v;
  else if (k === 'msr') G.msR = v;
  else if (k === 'msc') { const n = msCraft(v, +v2 || 1); if (!n) toast('Üretilemedi: malzeme, altın ya da seviye eksik'); }
  else if (k === 'mse') eatFood(v);
  else if (k === 'mso') msDeliver(+v);
  else if (k === 'mss') { const D = msData(), s = (D.spec[v] = D.spec[v] || {}), i = +v2, c = +v3; if (profGet(v).lv < MS_SPECLV[i] || s[i] === c) return msRender();
    if (s[i] != null) { if (G.p.gold < 500) { toast('Yeniden seçmek 500 altın'); return; } G.p.gold -= 500; }
    s[i] = c; toast('Uzmanlık: ' + MS_SPEC[v][i][c][1], true); recalc(G.p); saveGame(); }
  msRender();
}
// sayfa, kısayol (P), alt çubuk düğmesi, zanaatkâr NPC
(function msWire() {
  const ui = document.getElementById('ui');
  if (ui && !$('pProf')) { const d = document.createElement('div'); d.id = 'pProf'; d.className = 'panel'; d.innerHTML = '<button class="xbtn" data-act="close:pProf">✕</button><div id="profBody"></div>'; ui.appendChild(d); }
  if (!PANELS.includes('pProf')) PANELS.push('pProf');
  // Meslekler sayfası yalnızca zanaatkâr NPC'den açılır (kısayol ve alt çubuk düğmesi yok)
})();
{ const _a = act; act = function (a) {
  const ps = String(a).split(':'), k = ps[0];
  if (k === 'prof') return;
  if (/^ms[a-z]$/.test(k)) { msAct(k, ps[1], ps[2], ps[3]); return; }
  return _a.apply(this, arguments);
}; }
{ const _tp = togglePanel; togglePanel = function (id) { const r = _tp.apply(this, arguments); if (id === 'pProf' && $('pProf').classList.contains('open')) msRender(); return r; }; }
{ const _op = openPanel; openPanel = function (id) { const r = _op.apply(this, arguments); if (id === 'pProf') msRender(); return r; }; }
{ const _ru = refreshUI; refreshUI = function () { const r = _ru.apply(this, arguments); try { if ($('pProf') && $('pProf').classList.contains('open')) msRender(); } catch (e) {} return r; }; }
window.addEventListener('keydown', e => { if (e.key && e.key.toLowerCase() === 'p' && !e.ctrlKey && !e.metaKey && !/INPUT|TEXTAREA/.test((e.target || {}).tagName || '') && G.p && G.scene === 'play' && !G.fish) { e.preventDefault(); togglePanel('pProf'); } });
// zanaatkârın görevi varsa önce konuşma penceresi açılır (görevler + Meslekler düğmesi), yoksa doğrudan Meslekler sayfası
const craftHasQ = n => (n.quests || []).some(id => (G.p.q[id] && qReady(id)) || qAvail(id));
{ const _on = openNpc; openNpc = function (n) { if (n && n.role === 'craft' && !craftHasQ(n)) { G.openNpc = n; openPanel('pProf'); return; } return _on.apply(this, arguments); }; }
{ const _ch = craftHTML; craftHTML = function () { const n = G.openNpc; if (n && n.role === 'craft') return '<div class="ms-acts"><button class="tl-learn" data-act="msopen">Meslekler sayfasını aç</button></div>'; return _ch.apply(this, arguments); }; }
{ const _a = act; act = function (a) { if (a === 'msopen') { closeAll(true); openPanel('pProf'); return; } return _a.apply(this, arguments); }; }
