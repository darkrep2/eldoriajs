/* ================= AŞAMA 9: HİKÂYE, DİYALOGLAR =================
   Ana hikâye "Kadim Yemin": her bölge bir bölüm. Bölgeye ilk girişte görev vereniyle diyalog sahnesi,
   bölge bossu ilk kez düşünce kapanış sahnesi ve Yemin Parçası. Diyalog penceresi portreli, yazı
   akarak gelir, seçenekler küçük farklar yaratır. Görev Günlüğü → Hikâye sekmesinden bölümler yeniden okunur. */
SAVEF.push('story', 'oath');
// konuşanlar: n = bölgenin görev vereni, h = kahraman, a = anlatıcı
const STORY = [
  { t: 'Bozulan Yemin', i: [['a', 'Eldoria bin yıl boyunca tek bir sözle ayakta durdu: Kadim Yemin. Canavarlar uyudu, krallar barıştı. Sonra bir gece gökte bir yıldız söndü.'], ['n', 'Hoş geldin yolcu. O geceden beri kurtlar sürü halinde iniyor, goblinler tarlaları yakıyor. Hepsinin başında Gruknar var.'], ['n', 'Derler ki Yemin kırılınca parçaları dünyaya saçıldı. Gruknar\'ın boynunda parlayan şey... belki de onlardan biri.']], o: [['a', 'Gruknar düştüğünde boynundaki taş ışıkla çatladı. Avucunda soğuk, ağır bir parça kaldı.'], ['n', 'Bir Yemin Parçası! Demek söylentiler doğruymuş. Ormana git; Fısıltılı Orman\'da da aynı ışığı görmüşler.']] },
  { t: 'Ağların Annesi', i: [['n', 'Orman can çekişiyor. Ağaçlar fısıldamayı bıraktı; onları ağlarla susturdular.'], ['h', 'Ağları kim örüyor?'], ['n', 'Arachnea. Yemin kırıldığından beri yumurtaları hiç bitmiyor. Onu durdurmazsan ağlar köye kadar iner.']], o: [['a', 'Arachnea\'nın kalbinde ikinci parça atıyordu. Ağlar bir bir çözüldü ve ağaçlar yeniden konuştu.'], ['n', 'Fısıltıları duyuyor musun? Kuzeyi söylüyorlar: kurtların ormanında bir ayı uyanmış.']] },
  { t: 'Kurtların Efendisi', i: [['n', 'Kurtlar bu yıl hiç olmadığı kadar aç. Onları süren bir şey var.'], ['n', 'Kadim Boz Ayı Ursok bin yıldır mağarasında uyuyordu. Şimdi gözleri kızıl yanıyor.'], ['h', 'Parçalardan birini taşıyor olabilir.']], o: [['a', 'Ursok son kez kükredi. Pençesinin altından üçüncü parça yuvarlandı.'], ['n', 'Kurtlar dağılıyor. Ama dağların altında başka bir şey uyandı: ölüler kazıyor.']] },
  { t: 'Kemiklerin Lordu', i: [['n', 'Mortis, Kemik Lordu, ölüleri uyandırdı. Mezarlar boş, köyler korkudan uyuyamıyor.'], ['n', 'Ölüler Yemin\'in sözünü hatırlıyor; o söz onları yatırıyordu. Söz bozulunca kalktılar.'], ['h', 'O zaman sözü onarmak gerek.']], o: [['a', 'Mortis\'in tacı toza döndü. Kemikler sessizce yere çöktü; parça senin elindeydi.'], ['n', 'Dört parça... Hepsi birbirine doğru çekiliyor, hissediyor musun? Sanki bütün olmak istiyorlar.']] },
  { t: 'Örs Kralının Hıncı', i: [['n', 'Bu madenler halkımın gururuydu. Grimnar Örskıran onları kazdırdı, sonra hepsini gömdü.'], ['n', 'Ölü kral hâlâ çekiç sallıyor. Taşı canlandırdı, fareleri silahlandırdı.'], ['h', 'Örsünü susturacağım.']], o: [['a', 'Grimnar\'ın çekici yere düştü ve maden boyunca son bir yankı dolaştı.'], ['n', 'Halkım sana borçlu. Güneyde, çölün ortasında, bir cin kervanları yutuyormuş. Parçalardan biri de onda.']] },
  { t: 'Kum Fırtınası', i: [['n', 'Çöl acımasızdır yabancı. Zahrazar kervanlarımızı kumlara gömüyor.'], ['h', 'Bir cini nasıl yenersin?'], ['n', 'Fırtınasının gözünü bul. Cinler kendi rüzgârlarının ortasında savunmasızdır.']], o: [['a', 'Fırtına dindi. Kumların üstünde bir an için yıldız haritası belirdi, sonra kayboldu.'], ['n', 'O harita... Harabelerdeki duvarlarda da var. Firavunun mezarına bak.']] },
  { t: 'Uyanmış Firavun', i: [['n', 'Harabeleri kazdık ve laneti uyandırdık. Lütfen... bunu düzelt.'], ['n', 'Neferkhet, Yemin\'e ilk imza atan krallardan biriydi. Sözünün bozulduğunu görünce mezarından kalktı.'], ['h', 'Belki de öfkesi haklı. Ama dünyayı yakamaz.']], o: [['a', 'Firavun son nefesinde fısıldadı: "Yıldızları yiyen... geliyor." Parça soğuk bir ışıkla parladı.'], ['n', 'Yıldızları yiyen mi? Bu adı hiçbir kitapta okumadım. Bataklığın bilgeleri bilir belki.']] },
  { t: 'Bataklığın Açlığı', i: [['n', 'Bataklık zehirleniyor. Kaynağı derinlerdeki Vorgath.'], ['n', 'Vorgath her şeyi yer: balığı, ağacı, ışığı. Son zamanlarda daha da acıktı.'], ['h', 'Biri onu besliyor gibi.']], o: [['a', 'Vorgath\'ın midesinden çıkan parçada bir isim kazılıydı: Azhrakal.'], ['n', 'Azhrakal... Yıldız Yiyen. Demek bütün bunların arkasında o var. Kanyondaki lejyon da onun için yürüyor olabilir.']] },
  { t: 'Kızıl Lejyon', i: [['n', 'Karnag\'ın lejyonu krallığa yürümek üzere. Onları burada durdurmalıyız.'], ['n', 'Karnag bir parça taşıyor ve kendini yenilmez sanıyor. Ordusu da öyle sanıyor.'], ['h', 'O zaman önce Karnag\'ı düşürelim.']], o: [['a', 'Savaş ağası düştü, lejyon bayrağını yere bıraktı. Kanyon yıllar sonra ilk kez sustu.'], ['n', 'Krallık sana borçlu. Kuzeye geçit kapalı; Bruthak yolu tutuyor.']] },
  { t: 'Geçidin Hükümdarı', i: [['n', 'Geçit kapalı kaldıkça kuzeye tek bir kervan geçemez.'], ['n', 'Bruthak minotorları ve harpileri tek sesle yönetiyor. O ses Yemin\'den çalınmış bir güç.'], ['h', 'Geçidi açacağım.']], o: [['a', 'Bruthak\'ın boynuzları kırıldı; rüzgâr geçitten özgürce esmeye başladı.'], ['n', 'Yol açık. Ama zirvede kış hiç bitmiyor; Buzul Kraliçesi her şeyi dondurmuş.']] },
  { t: 'Buzul Kraliçesi', i: [['n', 'Zirvede kış hiç bitmiyor. Kraliçe her şeyi dondurdu.'], ['n', 'Nivara Yemin\'i korumak için parçasını buza gömdü. Ama korurken kendi kalbini de dondurdu.'], ['h', 'Onu durdurmam gerekse bile... anlıyorum.']], o: [['a', 'Nivara buz gibi bir gülümsemeyle parçayı sana uzattı: "Benden iyi koru."'], ['n', 'Ova\'da Ymir kıpırdanıyor. Kraliçe düşünce dev uyanmaya başladı.']] },
  { t: 'Ayaz Devi', i: [['n', 'Ymir uyanırsa bu ova bir daha bahar görmez.'], ['h', 'Dev neden şimdi uyanıyor?'], ['n', 'Parçalar birbirini çağırıyor. Sen ne kadar çok toplarsan, kalanlar o kadar huzursuzlanıyor.']], o: [['a', 'Ymir dizlerinin üstüne çöktü ve ova bin yıl sonra ilk kez eridi.'], ['n', 'Yarısını topladın. Denizden haber var: Thalassor gemileri yutuyor.']] },
  { t: 'Derinlerin Efendisi', i: [['n', 'Thalassor uyandı. Tek bir gemi bile limana dönemiyor.'], ['n', 'Denizciler bir şarkı duyuyor gece; Yemin\'in eski sözlerini söyleyen bir şarkı.'], ['h', 'Şarkıyı kim söylüyor?']], o: [['a', 'Thalassor derinlere çekilirken şarkı sustu. Dalgaların üstünde bir parça yüzüyordu.'], ['n', 'Şarkı Batık Ada\'dan geliyormuş. Ölü bir kaptan hâlâ onu söylüyor.']] },
  { t: 'Batık Filo', i: [['n', 'Batık filo her gece yeniden yüzeye çıkıyor. Ve her gece birini alıyor.'], ['n', 'Kaptan Morvane Yemin\'i koruyan filonun komutanıydı. Batarken parçayı bırakmadı.'], ['h', 'Ona görevinin bittiğini söyleyeceğim.']], o: [['a', 'Morvane selam verdi ve sise karıştı: "Nöbet senin artık." Elinde ıslak, parlayan bir parça kaldı.'], ['n', 'Krallık lanetli. Malachar ölümü bile reddetti.']] },
  { t: 'Ölümsüz Kral', i: [['n', 'Malachar krallığını ölümsüzlüğe mahkûm etti. Tacı kırılmalı.'], ['n', 'Yemin\'i bozan gece, Malachar bir anlaşma yaptı: halkının ruhu karşılığında sonsuz hayat.'], ['h', 'Kiminle anlaştı?']], o: [['a', 'Taç kırıldı. Malachar son kez gülümsedi: "Onunla... yıldızları yiyenle."'], ['n', 'Halk sonunda uyuyabilir. Ama volkan uyanmak üzere.']] },
  { t: 'Kül Efendisi', i: [['n', 'Ignaroth volkanın kalbinden doğdu. Onu söndürmeliyiz.'], ['n', 'Kül yağmuru her gün koyulaşıyor. Gökyüzünü kapatırsa yıldızlar görünmez olacak.'], ['h', 'Azhrakal yıldızların görünmesini istemiyor.']], o: [['a', 'Ignaroth söndü ve kül bulutu dağıldı. Gece gökyüzünde yıldızlar yeniden yandı.'], ['n', 'Bulutların üstünde bir ejder var. Fırtınaları o çağırıyor.']] },
  { t: 'Fırtına Ejderi', i: [['n', 'Skyrend göklerin efendisi olduğunu sanıyor. Ona yanıldığını göster.'], ['n', 'Ejderler Yemin\'in bekçileriydi. Skyrend bekçiliği bırakıp gökleri istedi.'], ['h', 'Gökler kimsenin değil.']], o: [['a', 'Skyrend kanatlarını kapattı ve sırtlara indi. Fırtına onunla birlikte dindi.'], ['n', 'Derinliklerde kristaller şarkı söylüyor. Kovan yeni bir kraliçe doğurdu.']] },
  { t: 'Kristal Kovan', i: [['n', 'Kovan madenlerimizi yuttu. Xylara ölmeli.'], ['n', 'Kristaller parçaların ışığını büyütüyor. Xylara o ışıkla yeni bir ordu yetiştiriyor.'], ['h', 'Işığı geri alacağım.']], o: [['a', 'Xylara\'nın tacındaki kristal söndü; madenler yeniden karanlık ve sessiz.'], ['n', 'Işık kayboldukça gölgeler güçleniyor. Umbraxis bunu bekliyordu.']] },
  { t: 'Gölgelerin Efendisi', i: [['n', 'Umbraxis ışığı yutuyor. Gölgelerin efendisi düşmeli.'], ['n', 'Gölgeler burada kendi iradeleriyle yürür. Senin gölgen bile sana ihanet edebilir.'], ['h', 'O zaman gölgeme sırtımı dönmem.']], o: [['a', 'Umbraxis dağıldığında gölgen yeniden ayaklarının dibine döndü.'], ['n', 'Dolunay kızarıyor. Lycaon kanlı ayın altında sürüsünü topluyor.']] },
  { t: 'Kanlı Ay', i: [['n', 'Dolunay her ay biraz daha kızarıyor. Yakında hiç batmayacak.'], ['n', 'Lycaon ayı tutsak etti. Ay batmazsa yıldızlar hiç doğmaz.'], ['h', 'Ayı serbest bırakacağım.']], o: [['a', 'Lycaon\'un uluması kesildi ve ay yavaşça beyaza döndü.'], ['n', 'Ejder Yuvası\'nda Pyrovex bekliyor. Ejderlerin en yaşlısı, en güçlüsü.']] },
  { t: 'Kızıl Ejder', i: [['n', 'Pyrovex yuvasında bekliyor. Ejder ırkının en güçlüsü.'], ['n', 'Pyrovex Yemin\'e imza atan son canlı. Senin onu tamamlayabileceğine inanmıyor.'], ['h', 'O zaman ona göstereceğim.']], o: [['a', 'Pyrovex başını eğdi: "Belki de yanılıyordum." Parçayı alevlerinin arasından sana uzattı.'], ['n', 'Kıyamet Kalesi\'nde son savunma hattı kuruldu. Vel\'Thuzar kapıda.']] },
  { t: 'Kıyametin Kapısı', i: [['n', 'Son savunma hattı burası. Vel\'Thuzar düşmezse dünya düşer.'], ['n', 'Vel\'Thuzar, Azhrakal\'ın sağ eli. Kapıyı o tutuyor.'], ['h', 'Kapıyı açacağım.']], o: [['a', 'Vel\'Thuzar\'ın zırhı paramparça oldu; ötesinde yıldızsız bir karanlık uzanıyordu.'], ['n', 'Sınır açıldı. Ötesi... dikkatli ol.']] },
  { t: 'Sınırın Bekçisi', i: [['n', 'Burası dünyanın son kıyısı. Ötesi... düşünmek bile istemiyorum.'], ['n', 'Xal\'atath sınırı bekliyor. Yemin\'in kalbine giden yol onun arkasında.'], ['h', 'Neredeyse tamamlandı.']], o: [['a', 'Xal\'atath çekildi; sınırın ötesinde tek bir yıldız titreşiyordu, sonuncusu.'], ['n', 'Son parça Azhrakal\'ın içinde. Yemin\'i ancak sen tamamlayabilirsin.']] },
  { t: 'Yıldız Yiyen', i: [['n', 'Azhrakal yıldızları yiyor. Kadim Yemin\'i ancak sen tamamlayabilirsin.'], ['a', 'Topladığın parçalar çantanda ısınıyor. Hepsi aynı anda, tek bir sözü fısıldıyor.'], ['h', 'Söz verdim. Sonuna kadar.']], o: [['a', 'Azhrakal\'ın içinden son parça kopunca bütün parçalar tek bir ışıkta birleşti.'], ['a', 'Kadim Yemin yeniden söylendi; bu kez senin sesinle. Gökte bütün yıldızlar bir bir yeniden yandı.']] }
];
const CHOICES = [['Söz veriyorum, yardım edeceğim.', 'oath'], ['Karşılığında ne kazanacağım?', 'gold']];

// ---- diyalog penceresi ----
let DLG = null;
function dlgOpen(lines, opt) {
  DLG = { lines, i: 0, ch: 0, opt: opt || {}, t0: performance.now() };
  let P = $('pDlg'); if (!P) { P = document.createElement('div'); P.id = 'pDlg'; P.className = 'panel'; $('ui').appendChild(P); // yazı akarken içerik yenilendiği için 'click' kaçabiliyor: basıldığı an (pointerdown) ilerle
    P.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (!DLG) return; const b = e.target.closest('[data-dlc]');
      if (b) { const c = DLG.opt.choices[+b.dataset.dlc], cb = DLG.opt.onChoice; dlgClose(); if (cb) cb(c[1]); return; } dlgNext(); });
    P.addEventListener('click', e => e.stopPropagation()); }
  P.classList.add('open'); dlgRender();
}
function dlgSpeaker(w) { const Z = ZONES[DLG.opt.zi != null ? DLG.opt.zi : G.zi], n = Z && (Z.npcs || []).find(x => x.role === 'quest'); const nn = (G.npcs || []).find(x => n && x.id === n.id) || n;
  return w === 'h' ? { name: G.p.name || 'Kahraman', ch: G.p.ch } : w === 'a' ? { name: 'Anlatıcı', ch: null } : { name: nn && nn.n || 'Görev Veren', ch: nn && nn.ch }; }
function dlgRender() {
  const P = $('pDlg'); if (!P || !DLG) return; const L = DLG.lines[DLG.i], S = dlgSpeaker(L[0]), full = L[1], shown = full.slice(0, Math.floor(DLG.ch)), last = DLG.i === DLG.lines.length - 1, done = DLG.ch >= full.length;
  P.innerHTML = '<div class="dlg ' + (L[0] === 'a' ? 'nar' : L[0] === 'h' ? 'hero' : '') + '"><canvas width="96" height="96"></canvas><div class="dlg-t"><b>' + esc(S.name) + '</b>' + (DLG.opt.title ? '<small>' + esc(DLG.opt.title) + '</small>' : '') + '<p>' + esc(shown) + (done ? '' : '<i class="cur">▍</i>') + '</p>' +
    (done && last && DLG.opt.choices ? '<div class="dlg-c">' + DLG.opt.choices.map((c, i) => '<button class="btn" data-dlc="' + i + '">' + esc(c[0]) + '</button>').join('') + '</div>' : '<small class="dlg-h">' + (done ? (last ? 'Kapatmak için tıkla' : 'Devam için tıkla ▸') : '') + '</small>') + '</div></div>';
  const cv = P.querySelector('canvas'), g = cv.getContext('2d'); g.imageSmoothingEnabled = false;
  if (S.ch) { try { const f = charFaceCanvas(S.ch, 96); if (f) g.drawImage(f, 0, 0); } catch (e) {} } else { g.fillStyle = '#ffe08a'; g.font = '56px Cinzel,serif'; g.textAlign = 'center'; g.fillText('❂', 48, 66); }
}
function dlgNext() { if (!DLG) return; const L = DLG.lines[DLG.i]; if (DLG.ch < L[1].length) { DLG.ch = L[1].length; dlgRender(); return; }
  if (DLG.i < DLG.lines.length - 1) { DLG.i++; DLG.ch = 0; blip(480); dlgRender(); return; } if (DLG.opt.choices) return; const cb = DLG.opt.onEnd; dlgClose(); if (cb) cb(); }
function dlgClose() { DLG = null; const P = $('pDlg'); if (P) P.classList.remove('open'); }
setInterval(() => { try { if (!DLG) return; const L = DLG.lines[DLG.i]; if (DLG.ch < L[1].length) { DLG.ch += G.testFast ? 999 : 2.2; dlgRender(); } } catch (e) {} }, 30);
document.addEventListener('keydown', e => { if (DLG && (e.code === 'Space' || e.code === 'Enter')) { e.preventDefault(); e.stopPropagation(); dlgNext(); } if (DLG && e.code === 'Escape' && !DLG.opt.choices) { dlgClose(); } }, true);
{ const _ca = closeAll; closeAll = function () { const r = _ca.apply(this, arguments); if (DLG && !DLG.opt.keep) dlgClose(); return r; }; }

// ---- bölüm akışı ----
const fillLines = (zi, L) => L.map(([w, t]) => [w, t]);
function storyIntro(zi) {
  const C = STORY[zi], p = G.p; if (!C) return; p.story = p.story || {};
  dlgOpen(fillLines(zi, C.i), { zi, title: 'Bölüm ' + (zi + 1) + ': ' + C.t, keep: 1, choices: CHOICES, onChoice: k => {
    p.story[zi] = p.story[zi] || {}; p.story[zi].s = 1; p.story[zi].c = k;
    if (k === 'oath') { p.oath = (p.oath || 0) + 1; toast('Yemin sözün güçleniyor (' + p.oath + ')'); } else { const g = 40 + G.Z.lv[0] * 25; p.gold += g; toast('+' + fmtN(g) + ' altın peşin'); }
    banner('Bölüm ' + (zi + 1) + ': ' + C.t, 'Hedef: ' + (EN[ZONES[zi].boss] ? EN[ZONES[zi].boss].n.split(',')[0] : 'bölge bossu') + ' · Görev Günlüğü → Hikâye'); saveGame(); } });
}
function storyOutro(zi) {
  const C = STORY[zi], p = G.p; if (!C) return; p.story = p.story || {}; const st = p.story[zi] = p.story[zi] || {}; if (st.d) return; st.d = 1;
  const xp = Math.round(need(p.lvl) * .25), g = Math.round((80 + ZONES[zi].lv[1] * 40) * (st.c === 'oath' ? 1.5 : 1));
  addMat('Yemin Parçası', 1); p.gold += g; addXp(xp);
  const end = zi === STORY.length - 1 ? [['a', (p.oath || 0) >= 18 ? 'Verdiğin her söz bir yıldız oldu. Eldoria\'nın göğü hiç bu kadar parlak olmamıştı.' : 'Gökyüzü yeniden yandı; ama bazı yıldızlar sönük kaldı. Belki de bazı sözler hiç verilmedi.']] : [];
  G.stPend = () => dlgOpen(fillLines(zi, C.o).concat(end), { zi, keep: 1, title: 'Bölüm ' + (zi + 1) + ' tamamlandı', onEnd: () => banner('Yemin Parçası ' + Object.values(p.story).filter(x => x.d).length + ' / ' + STORY.length, '+' + fmtN(g) + ' altın · +' + fmtN(xp) + ' TP') });
  saveGame();
}
MAT['Yemin Parçası'] = MAT['Yemin Parçası'] || { v: 0 };
// bölgeye girince bölüm açılışı
setInterval(() => { try { const p = G.p; if (!p || G.scene !== 'play' || G.bt || DLG || anyPanel() || (typeof DG !== 'undefined' && DG) || G.trans || $('pStarter') || (!G.testFast && typeof needStarter === 'function' && needStarter(p))) return; p.story = p.story || {};
  if (G.testFast && !G.storyTest) return;
  if (G.stPend) { const f = G.stPend; G.stPend = null; f(); return; }
  const zi = G.zi; if (!STORY[zi] || (p.story[zi] && p.story[zi].s)) return; 
  storyIntro(zi);
} catch (e) { console.warn(e); } }, 250);
// boss ilk kez düşünce bölüm kapanışı
{ const _eb = endBattle; endBattle = async function (r) { const p = G.p, k0 = p && p.bossK ? p.bossK[G.zi] || 0 : 0; const res = await _eb.apply(this, arguments);
  try { if (p && (p.bossK[G.zi] || 0) > k0) storyOutro(G.zi); } catch (e) { console.warn(e); } return res; }; }
// eski kayıtlar: önceden yenilmiş bosslar bölümü tamamlanmış sayılır (parça verilir, sahne gösterilmez)
setInterval(() => { try { const p = G.p; if (!p || p._st9) return; p._st9 = 1; p.story = p.story || {}; for (const zi in (p.bossK || {})) if (p.bossK[zi] && STORY[zi] && !(p.story[zi] && p.story[zi].d)) { p.story[zi] = { s: 1, d: 1, c: 'oath', old: 1 }; addMat('Yemin Parçası', 1); } } catch (e) {} }, 1500);
SAVEF.push('_st9');

// ---- Görev Günlüğü → Hikâye ----
function storyBookHTML() {
  const p = G.p, S = p.story || {}, nd = Object.values(S).filter(x => x.d).length;
  let h = '<div class="sealhead"><div><b>Kadim Yemin</b> · ' + nd + ' / ' + STORY.length + ' bölüm · Yemin Parçası ' + (p.mats['Yemin Parçası'] || 0) + ' · verilen söz ' + (p.oath || 0) + '</div><div class="mt">Her bölge bir bölüm. Bölgeye ilk girişte başlar, bölge bossu düşünce biter.</div></div><div class="seallist">';
  STORY.forEach((C, zi) => { const s = S[zi] || {}, st = s.d ? 'done' : s.s ? 'on' : 'lock';
    h += '<div class="sealrow story ' + st + '"><i style="background:' + (s.d ? '#9cf0c4' : s.s ? '#ffd27a' : '#555') + '"></i><b>' + (zi + 1) + '. ' + (s.s || s.d ? C.t : '???') + '</b><small>' + ZONES[zi].name + '</small><span>' + (s.d ? 'Tamamlandı' : s.s ? 'Devam ediyor' : 'Kilitli') + '</span>' + (s.s || s.d ? '<button class="btn sm ghost" data-act="stread:' + zi + '">Oku</button>' : '') + '</div>'; });
  return h + '</div>';
}
{ const _a = act; act = function (a) { const [k, v] = String(a).split(':'); if (k === 'stread') { const zi = +v, C = STORY[zi], s = (G.p.story || {})[zi] || {}; closeAll(true); dlgOpen(C.i.concat(s.d ? C.o : []), { zi, title: 'Bölüm ' + (zi + 1) + ': ' + C.t }); return; } return _a.apply(this, arguments); }; }
// diyalog açıkken yaratıklar saldırmaz
setInterval(() => { try { if (DLG && G.p) G.p.safeT = Math.max(G.p.safeT || 0, .6); } catch (e) {} }, 250);

// hikâye penceresi açıkken NPC penceresi üstüne açılmaz; önce hikâye biter
{ const _on = openNpc; openNpc = function () { if (DLG) { dlgNext(); return; } return _on.apply(this, arguments); }; }
