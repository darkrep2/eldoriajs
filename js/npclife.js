/* ================= AŞAMA 4: DÜNYA, YERLEŞİMLER, NPC'LER =================
   - Her NPC ile sohbet: bölge hakkında, söylentiler (gerçek yerleri gösterir ve haritada işaretler), kendisi hakkında
   - Günün saatine ve tanışıklığa göre selam; NPC seni hatırlar
   - Yakınından geçerken NPC'ler kafa üstü balonla konuşur (rol, saat ve hava durumuna göre)
   - Kampa dönünce karşılanırsın */
SAVEF.push('npcMet');
const DIR8 = ['doğu', 'güneydoğu', 'güney', 'güneybatı', 'batı', 'kuzeybatı', 'kuzey', 'kuzeydoğu'];
const dirTo = (a, b) => DIR8[(Math.round(Math.atan2(b.y - a.y, b.x - a.x) / (Math.PI / 4)) + 8) % 8];
const farTxt = (a, b) => { const d = Math.hypot(b.x - a.x, b.y - a.y); return d < 900 ? 'hemen yakında' : d < 2200 ? 'biraz ileride' : 'epey uzakta'; };
const hourNow = () => Math.floor((typeof clockMin === 'function' ? clockMin() : 480) / 60);
const greetT = () => { const h = hourNow(); return h < 5 ? 'Hayırlı geceler' : h < 11 ? 'Günaydın' : h < 17 ? 'İyi günler' : h < 21 ? 'İyi akşamlar' : 'Hayırlı geceler'; };
const npcName = n => (n.n || ROLEN[n.role] || 'Yabancı').split(',')[0];

// ---- sohbet konuları ----
function talkZone(n) {
  const Z = G.Z, p = G.p, B = EN[Z.boss], nx = ZONES[G.zi + 1];
  let t = Z.name + ' (Sv ' + Z.lv[0] + '–' + Z.lv[1] + '). ' + (Z.lore || '') + ' ';
  if (B) t += 'Buranın en büyük belası ' + B.n.split(',')[0] + (B.weak && B.weak.length ? '; ' + B.weak.map(e => String(elName(e)).replace(/<[^>]*>/g, '').trim()).join(' ve ') + ' ona iyi gelmez derler' : '') + '. ';
  if (p.lvl < Z.lv[0]) t += 'Sana açık konuşayım: buralar senin için henüz erken. Köyün yakınında kal.';
  else if (p.lvl > Z.lv[1] - 1 && nx) t += 'Sen bu topraklara sığmıyorsun artık. ' + nx.name + ' seni bekliyor.';
  else t += 'Köyün çevresi daha sakin; uzaklaştıkça yaratıklar sertleşir.';
  return t;
}
function rumorList(n) {
  const p = G.p, W = G.W, L = [];
  for (const v of (G.vistas || [])) if (!(p.vistas && p.vistas[v.id])) L.push({ x: v.x, y: v.y, n: 'Manzara', t: dirTo(n, v) + ' tarafında, ' + farTxt(n, v) + ', eski bir anıt varmış. Tepesinden bütün bölge görünürmüş, gezginler oraya çıkmadan buradan gitmez.' });
  for (const e of G.enemies) if (!e.dead && e.d.rare) L.push({ x: e.x, y: e.y, n: e.d.n.split(',')[0], t: '★ ' + e.d.n.split(',')[0] + ' ' + dirTo(n, e) + ' taraflarında görülmüş. Avcılar bile yaklaşmıyor ama derisi altın eder.' });
  for (const e of G.enemies) if (!e.dead && e.d.fb) L.push({ x: e.x, y: e.y, n: e.d.n.split(',')[0], t: e.d.n.split(',')[0] + ' ' + dirTo(n, e) + ' yönünde, ' + farTxt(n, e) + ' pusu kurmuş. Ganimeti bol ama tek başına gitme.' });
  for (const z of (W.puz || [])) if (!(p.puz && p.puz[z.id])) L.push({ x: z.x, y: z.y, n: 'Kadim Mühür', t: dirTo(n, z) + ' tarafında kadim bir mühür taşı duruyor. Çözeni ödüllendirdiği söylenir; ben denedim, başım döndü.' });
  const bo = G.enemies.find(e => e.boss && !e.dead); if (bo && !p.bossK[G.zi]) L.push({ x: bo.x, y: bo.y, n: bo.d.n.split(',')[0], t: bo.d.n.split(',')[0] + ' ' + dirTo(n, bo) + 'deki inine çekilmiş. Hazır olmadan kapısını çalma.' });
  if (G.car) L.push({ x: G.car.x, y: G.car.y, n: 'Kervan', t: 'Yolda bir kervan var; haydutlar peşindeymiş. Korursan kervancılar cömert davranır.' });
  return L;
}
function talkRumor(n) {
  const L = rumorList(n); if (!L.length) return 'Bu aralar sakin. Ne söylenti var ne dedikodu; belki de herkes senden korkuyordur.';
  G.rumI = ((G.rumI || 0) + 1) % L.length; const R = L[G.rumI];
  G.rumorMark = { x: R.x, y: R.y, n: R.n, t: 240 }; return R.t.charAt(0).toLocaleUpperCase('tr') + R.t.slice(1) + ' (haritanda işaretledim)';
}
const SELF = {
  quest: ['Bu köyün derdi benim derdim. Kimse dinlemese de ben buradayım.', 'Yaşlandım ama gözlerim hâlâ keskin. Kim gelir kim gider, hepsini görürüm.'],
  shop: ['Ticaret kan gibidir, durursa köy ölür. Ben de durmam.', 'Her yolcunun bir ihtiyacı var; benimki de onların kesesi.'],
  smith: ['Örs yalan söylemez. İyi çelik sabır ister, kötü çelik ise can alır.', 'Babam da demirciydi, dedem de. Bu ateş üç kuşaktır sönmedi.'],
  craft: ['Elimden geçen her şey bir hikâye taşır.'],
  bounty: ['Nişan topluyorum, karşılığında iyi silah veriyorum. Basit bir anlaşma.', 'Duvardaki ilanlar uzadıkça uykum kaçıyor.'],
  rift: ['Kapılar açıldıkça ötelerden fısıltılar geliyor. Biri bekçilik yapmalı.'],
  side: ['Yolum buradan geçti, biraz soluklanıyorum. Sen de otur istersen.', 'Her bölgeyi gezdim sayılır. En güzeli hâlâ ilk gördüğüm.'],
  lore: ['Eski kitaplar Kadim Yemin\'den söz eder: dünya bir sözle bağlanmış, söz bozulunca her şey uyanmış.', 'Tarih tekerrürden ibarettir; dinlemeyen hep aynı hatayı yapar.'],
  ally: ['Kılıcım boşta durmaktan sıkıldı. Doğru bir sebep bulursam seninle gelirim.'],
  gear: ['Raflarım her gün yenilenir. Bugün kaçırdığını yarın bulamayabilirsin.'],
  lockm: ['Her kilit bir bilmecedir; ben bilmeceleri severim.'],
  stable: ['İyi bir binek yolu yarı yarıya kısaltır.']
};
function talkSelf(n) { const L = SELF[n.role] || SELF.side; return 'Ben ' + npcName(n) + '. ' + L[(hashStr(n.id || n.n || '') + (G.p.npcMet && G.p.npcMet[n.id] || 0)) % L.length]; }
function hashStr(s) { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 100003; return h; }

{ const _on = openNpc; openNpc = function (n) {
  try { if (n && n.id) { const p = G.p; p.npcMet = p.npcMet || {}; p.npcMet[n.id] = (p.npcMet[n.id] || 0) + 1; } G.npcSay = null; } catch (e) {}
  return _on.apply(this, arguments);
}; }
{ const _rn = renderNpc; renderNpc = function () {
  const r = _rn.apply(this, arguments);
  try { const n = G.openNpc, B = $('npcBody'), p = G.p; if (!n || !B) return r; const say = B.querySelector('p.say'); if (!say) return r;
    const met = (p.npcMet && p.npcMet[n.id]) || 1;
    const txt = G.npcSay && G.npcSay.id === n.id ? G.npcSay.t : (met > 1 ? greetT() + ', ' + (met > 5 ? 'eski dostum' : 'yine sen') + '. ' : greetT() + ', yabancı. ') + n.hi;
    say.textContent = '“' + txt + '”';
    if (!B.querySelector('.npctalk')) say.insertAdjacentHTML('afterend', '<div class="npctalk"><button class="chip" data-act="ntalk:zone">Bu bölge</button><button class="chip" data-act="ntalk:rumor">Söylenti var mı?</button><button class="chip" data-act="ntalk:self">Sen kimsin?</button></div>');
  } catch (e) { console.warn(e); }
  return r;
}; }
{ const _a = act; act = function (a) { const [k, v] = String(a).split(':'); if (k === 'ntalk') { const n = G.openNpc; if (!n) return;
  const t = v === 'zone' ? talkZone(n) : v === 'rumor' ? talkRumor(n) : talkSelf(n); G.npcSay = { id: n.id, t }; blip(520); renderNpc(); return; }
  return _a.apply(this, arguments); }; }
// söylenti işareti: hedef okunda görünür, varınca kalkar
{ const _h = hunts; hunts = function () { const L = _h.apply(this, arguments); try { const R = G.rumorMark, p = G.p; if (R && p) { if (Math.hypot(p.x - R.x, p.y - R.y) < 140) G.rumorMark = null; else L.push({ k: 'rumor', x: R.x, y: R.y, n: (R.tag || 'Söylenti') + ': ' + R.n, c: R.tag ? '#3ff0c8' : '#9cf0ff', ic: R.tag ? '➤' : '❝' }); } } catch (e) {} return L; }; }
setInterval(() => { try { if (G.rumorMark && !G.bt) { G.rumorMark.t -= 1; if (G.rumorMark.t <= 0) G.rumorMark = null; } } catch (e) {} }, 1000);

// ---- kafa üstü balonlar ----
const BARK = {
  quest: ['Yolun açık olsun.', 'Gözünü dört aç, yollar tehlikeli.', 'Bir işim olsa seni çağırırım.'],
  shop: ['Taze iksir! Ucuz değil ama hayat kurtarır!', 'Gel bak, almasan da bak!', 'Altının varsa malım var.'],
  smith: ['*çın* *çın*', 'Bu ateş bugün iyi yanıyor.', 'Kılıcın körelmiş gibi duruyor.'],
  bounty: ['Ödül ilanları güncellendi!', 'Nişanların var mı?'],
  side: ['Ah, bacaklarım...', 'Bu köyün ekmeği güzel.', 'Kuzeye gidenler geri dönmüyor diyorlar.'],
  lore: ['Tarih tozlu raflarda uyur.', 'Kadim Yemin... bozulmamalıydı.'],
  rift: ['Kapılar huzursuz bu gece.'], gear: ['Yeni mallar geldi!'], lockm: ['Kilit mi? Açarım.'], ally: ['Bir maceraya hazırım.'], craft: ['Malzemen varsa hünerim var.']
};
const BARK_N = ['Ay doğdu, kapıları kapatın.', 'Gece yaratıkları daha saldırgan olur.', 'Uykum geldi...'];
const BARK_R = ['Bu yağmur hiç dinmeyecek mi?', 'Islandım iliklerime kadar.'];
setInterval(() => { try {
  const p = G.p; if (!p || G.bt || G.scene !== 'play' || !G.npcs) return;
  const near = G.npcs.filter(n => Math.hypot(n.x - p.x, n.y - p.y) < 260 && !(n._bark && n._bark.t > 0)); if (!near.length || Math.random() < .35) return;
  const n = pick(near), night = typeof isNight === 'function' && isNight(), wx = G.wx && (G.wx.k === 'rain' || G.wx.k === 'storm');
  const pool = night && Math.random() < .4 ? BARK_N : wx && Math.random() < .4 ? BARK_R : (BARK[n.role] || BARK.side);
  n._bark = { s: pick(pool), t: 4 };
} catch (e) {} }, 3000);
{ const _dn = drawNpcMap; drawNpcMap = function (c, n) {
  const r = _dn.apply(this, arguments);
  try { const b = n._bark; if (b && b.t > 0) { b.t -= 1 / 60; const a = Math.min(1, b.t * 2); c.save(); c.globalAlpha = a; c.font = '12px "Alegreya Sans",sans-serif';
    const w = c.measureText(b.s).width + 16, x = n.x - w / 2, y = n.y - 108; c.fillStyle = 'rgba(14,18,34,.88)'; c.strokeStyle = 'rgba(200,210,255,.45)'; c.lineWidth = 1;
    c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, 20, 6); else c.rect(x, y, w, 20); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(n.x - 5, y + 20); c.lineTo(n.x, y + 26); c.lineTo(n.x + 5, y + 20); c.fill();
    c.fillStyle = '#f0ead8'; c.textAlign = 'center'; c.fillText(b.s, n.x, y + 14); c.restore(); } } catch (e) {}
  return r;
}; }

// ---- kampa dönünce karşılama (köyler zaten adıyla karşılanıyor) ----
setInterval(() => { try {
  const p = G.p, W = G.W; if (!p || !W || G.bt || G.scene !== 'play') return;
  const inCamp = Math.hypot(p.x - W.camp.x, p.y - W.camp.y) < W.camp.r;
  if (inCamp && G.inCamp === false) feed('<b class="gold">⌂ ' + (W.camp.name || G.Z.name) + '</b> · ' + greetT() + ', burada güvendesin');
  G.inCamp = inCamp;
} catch (e) {} }, 700);

// ---- köylüler (gezgin halk) de NPC'ler gibi kafa üstü balonla konuşur ----
function drawBubble(c, x, y, s, a) { c.save(); c.globalAlpha = a; c.font = '12px "Alegreya Sans",sans-serif';
  const w = c.measureText(s).width + 16, bx = x - w / 2; c.fillStyle = 'rgba(14,18,34,.88)'; c.strokeStyle = 'rgba(200,210,255,.45)'; c.lineWidth = 1;
  c.beginPath(); if (c.roundRect) c.roundRect(bx, y, w, 20, 6); else c.rect(bx, y, w, 20); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x - 5, y + 20); c.lineTo(x, y + 26); c.lineTo(x + 5, y + 20); c.fill();
  c.fillStyle = '#f0ead8'; c.textAlign = 'center'; c.fillText(s, x, y + 14); c.restore(); }
{ const _ue = useEvent; useEvent = function (ev) {
  if (ev && ev.k === 'folk') { const p = G.p; ev._bark = { s: ev.say || pick(FOLKSAY), t: 4 }; ev.say = pick(FOLKSAY); ev.wait = 3; ev.mv = false; ev.dir = Math.abs(p.x - ev.x) > Math.abs(p.y - ev.y) ? (p.x < ev.x ? 1 : 3) : (p.y < ev.y ? 0 : 2); return; }
  return _ue.apply(this, arguments);
}; }
{ const _de = drawEvent; drawEvent = function (c, ev, hv) {
  const r = _de.apply(this, arguments);
  try { const b = ev && ev.k === 'folk' && ev._bark; if (b && b.t > 0) { b.t -= 1 / 60; drawBubble(c, ev.x, ev.y - 96, b.s, Math.min(1, b.t * 2)); } } catch (e) {}
  return r;
}; }
setInterval(() => { try { const p = G.p; if (!p || G.bt || G.scene !== 'play' || !G.events) return; if (Math.random() < .5) return;
  const L = G.events.filter(e => e.k === 'folk' && !(e._bark && e._bark.t > 0) && Math.hypot(e.x - p.x, e.y - p.y) < 300); if (L.length) { const e = pick(L); e._bark = { s: pick(FOLKSAY), t: 4 }; } } catch (e) {} }, 4000);
