# Savaşçı yetenekleri — 1. dilim (motor + arayüz + Yara Haritacısı) Uygulama Planı

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Yetenek ağacı sistemini uçtan uca kurmak: mekanik sözlüğü, puanlar, 8 yuvalı diziliş, düşman bölgeleri ve niyeti, Rün Gecesi yetenek sayfası ve savaş çubuğu; ilk ağaç olarak Yara Haritacısı'nı oynanabilir hale getirmek.

**Architecture:** Yetenekler veri tarifidir (`{trig, if, do}` dizileri); `js/mechanics.js` bu tarifleri yorumlar ve savaş motorundaki olay noktalarından (vuruş, öldürme, tur başı/sonu) tetiklenir. Ağaç verisi sınıf başına `js/trees/<sınıf>.js` dosyasında durur. Açıklama metni tariften üretilir. Bu dilim kalıbı kanıtlar; kalan 9 ağaç ikinci planda eklenir.

**Tech Stack:** Düz `<script>` JavaScript (modül yok), Canvas, HTML/CSS; testler Node + Playwright (`require('playwright')` kurulu).

**Spec:** `docs/superpowers/specs/2026-12-04-savasci-yetenekleri-design.md`

## Global Constraints

- Yeni dosyalar `index.html` betik sırasına eklenir: `mechanics.js` `skills.js`'ten hemen önce, `trees/warrior.js` `skills.js`'ten hemen sonra.
- Puan: seviye 2–100 arası seviye başına 1 puan (toplam 99).
- Düğüm maliyeti kademeye göre: 1. kademe 2, 2. kademe 3, 3. kademe 4, 4. kademe 5, imza 8.
- Kademe kilidi (o ağaca harcanmış puan): 2. kademe 8, 3. kademe 20, 4. kademe 36, imza 52.
- Savaşta 8 aktif yuva; pasifler öğrenildiği an çalışır.
- Rün Gecesi renkleri: zemin `#0f1326`, panel `#1c2340`, koyu panel `#161c36`, çizgi `#3a4670`, aktif `#3ff0c8`, pasif/köprü `#b07aff`, uyarı `#ff4a8a`, metin `#c8d2ff`. Yazı: başlıklar Silkscreen, metin VT323 (fontlar `assets/fonts/` altına yerel kopya; çevrimdışı çalışmalı).
- Görseller elle çizilmez; ikon ve efekt paketleri kullanıcı tarafından indirilip eklenir, kaynakları Emeği Geçenler'e yazılır.
- Eski kayıtlar açılmalı; eski yetenek alanları yok sayılır.
- Bütün oyuncuya görünen metin Türkçe.

## Review Focus

1. **Eski kayıt:** `tal`/`sk`/`load` alanları olan eski bir kayıt açılınca oyun çökmeden açılmalı, puanlar seviyeye göre doğru hesaplanmalı → Task 3 testi `eski_kayit_acilir`.
2. **Puanı yetmeyen öğrenme ve kilitli kademe:** yeterli puan ya da kademe şartı yokken öğren düğmesi işe yaramamalı, puan eksilmemeli → Task 3 testi `kilitli_dugum_ogrenilmez`.
3. **Sıfırlama sonrası yuvalar:** ağaç sıfırlanınca yuvalarda kalan, artık bilinmeyen aktifler temizlenmeli → Task 3 testi `sifirlama_yuvalari_temizler`.
4. **Ölü hedefe tetikleme:** öldüren vuruşun ardından gelen tetiklemeler (sıçrama, ek yara) ölü birime işlememeli, savaş kilitlenmemeli → Task 2 testi `olu_hedefe_tetik_yok`.
5. **Sonsuz tetik zinciri:** bir tetikleyicinin etkisi aynı tetikleyiciyi yeniden çalıştırırsa zincir derinlik sınırında (4) durmalı → Task 2 testi `tetik_zinciri_sinirli`.

---

## Dosya yapısı

- Create `js/mechanics.js`: sayaç kutusu, olay yayını, koşullar, etkiler, tarif yorumlayıcı, açıklama üretici.
- Modify `js/skills.js`: ağaç kaydı, puanlar, öğrenme/sıfırlama, diziliş, `heroSkills`, pasiflerin tetik kaydı.
- Create `js/trees/warrior.js`: Savaşçının ağaç verisi (bu dilimde yalnız Yara Haritacısı dolu, diğer 9 ağaç başlık ve kural metniyle boş).
- Modify `js/battle.js`: olay noktaları, düşman bölgeleri, niyet, ön/arka sıra.
- Create `js/talents.js`: yetenek sayfası ve diziliş ekranı (arayüz).
- Create `css/runes.css`: Rün Gecesi değişkenleri ve yeni ekranların stilleri.
- Modify `js/ui.js`: savaş çubuğu (8 yuva), düşman üstü göstergeler, HUD menüsüne "Yetenekler (K)".
- Modify `js/main.js`: `act` yönlendirmeleri ve K tuşu.
- Modify `js/characters.js`: `SAVEF` alanları `tree`, `loadout`; `newPlayer` varsayılanları.
- Create `tests/run.js`, `tests/helpers.js`, `tests/*.test.js`.

---

### Task 1: Test düzeneği

**Files:**
- Create: `tests/run.js`, `tests/helpers.js`, `tests/smoke.test.js`

**Interfaces:**
- Produces: `helpers.boot(page)` → oyunu açar, yeni Savaşçı yaratır, `G.scene==='play'` olana kadar bekler, `G.testFast=true` yapar. `helpers.battle(page, foeType, lvl)` → en yakın düşman yerine verilen türde bir düşmanla savaş başlatır ve `G.bt.pending` bekler. `node tests/run.js [ad]` → `tests/*.test.js` dosyalarını sırayla çalıştırır, her dosya `module.exports = async (page, h) => {...}` biçiminde; başarısızlıkta çıkış kodu 1, sayfa hataları (`pageerror`) da başarısızlık sayılır.

- [ ] **Step 1:** `tests/smoke.test.js` yaz: boot sonrası `G.p.cls==='warrior'`, savaş başlatınca `G.bt.pending.u.isP===true`.
- [ ] **Step 2:** `node tests/run.js smoke` çalıştır → dosyalar olmadığı için FAIL.
- [ ] **Step 3:** `run.js` ve `helpers.js`'yi yaz (Playwright chromium, `file://` ile `index.html`, 1600×900).
- [ ] **Step 4:** `node tests/run.js smoke` → PASS.
- [ ] **Step 5:** Commit `test: oyun içi test düzeneği`.

### Task 2: Mekanik sözlüğü (`js/mechanics.js`)

**Files:**
- Create: `js/mechanics.js`; Modify: `index.html`, `js/battle.js`
- Test: `tests/mechanics.test.js`

**Interfaces:**
- Produces:
  - `cnt(u, key, region?) → number`, `cntAdd(u, key, n, region?)`, `cntSet(u, key, n, region?)`: birimin `u.cnt` sayaç kutusu.
  - `on(trigger, owner, recipe)` / `off(owner)`: savaş boyu tetik kaydı. Tetikleyiciler: `'hit','crit','kill','hurt','block','turnStart','turnEnd','battleStart','statusApplied','statusEnd'`.
  - `emit(trigger, ctx)` async: `ctx = {src, tgt, dmg, el, skill}`; derinlik sınırı 4.
  - `runRecipe(u, skill, targets) ` async: `skill.do` dizisini sırayla çalıştırır.
  - Etki türleri (`do` öğeleri, `{t:'…', …}`): `dmg {pow, el, hits}`, `status {k, ch, dur}`, `cleanse {k}`, `cnt {key, n, region:'hit'|'most'|'least'|<ad>}`, `heal {pow}`, `shield {pow, dur}`, `rage {n}`, `delay {turns, do}`, `push {dir:'front'|'back'}`, `shove {turns}` (sırayı kaydır), `jump {do}` (en yakın canlı komşu hedefe), `custom {fn}` (kaçış kapısı: `MECH_FN[fn](ctx)`).
  - Koşullar (`if` öğeleri): `{has:'status', k}`, `{cnt, key, gte, region?}`, `{broken: region|'any'|'all'}`, `{hp:'lt'|'gt', v}`, `{intent: kind}`, `{row:'front'|'back'}`.
  - `describeSkill(skill) → string` (Türkçe açıklama, tariften).
- Battle hooks: `dealRaw` sonunda `emit('hurt')`; vuruş hesaplandıktan sonra `emit('hit')`/`emit('crit')`; `killUnit` içinde `emit('kill')`; `takeTurn` başında `emit('turnStart')`, `endTurn` içinde `emit('turnEnd')`; `startBattle` sonunda `emit('battleStart')`.

- [ ] **Step 1: Failing tests** (`tests/mechanics.test.js`):
  - `sayac_ekle_oku`: `cntAdd(f,'wound',2,'arm')` → `cnt(f,'wound','arm')===2`.
  - `tetik_vurunca`: `on('hit', hero, {do:[{t:'cnt',key:'wound',n:1,region:'hit'}]})`, kahraman temel saldırı yapınca hedefin toplam yarası 1.
  - `kosul_durum`: `{if:[{has:'status',k:'bleed'}], do:[{t:'dmg',pow:1}]}` kanamasız hedefe hasar vermez, kanamalıya verir.
  - `olu_hedefe_tetik_yok`: öldüren vuruşun `jump` etkisi ölü hedefi atlar, savaş `finish`'e ulaşır.
  - `tetik_zinciri_sinirli`: `hit` → `dmg` → yeniden `hit` döngüsü 4. derinlikte durur, test 5 saniyede biter.
  - `aciklama_uretir`: `describeSkill({do:[{t:'dmg',pow:1.4},{t:'status',k:'bleed',ch:.5,dur:3}]})` metni "×1.4" ve "Kanama" içerir.
- [ ] **Step 2:** `node tests/run.js mechanics` → FAIL.
- [ ] **Step 3:** `js/mechanics.js`'yi yaz, `index.html`'e ekle, `battle.js` olay noktalarını bağla.
- [ ] **Step 4:** `node tests/run.js mechanics smoke` → PASS; `/home/claude/test/runall.sh` mevcut testleri hâlâ geçiyor.
- [ ] **Step 5:** Commit `feat: mekanik sözlüğü ve savaş olayları`.

### Task 3: Ağaçlar, puanlar, diziliş (`js/skills.js`, `js/trees/warrior.js`)

**Files:**
- Modify: `js/skills.js`, `js/characters.js`, `index.html`
- Create: `js/trees/warrior.js`
- Test: `tests/trees.test.js`

**Interfaces:**
- Consumes: `on`, `off`, `runRecipe`, `describeSkill` (Task 2).
- Produces:
  - `TREES[cls] = [{id, n, rule, intro, combo, nodes:[{id, n, kind:'a'|'p', tier:1-4|5, pos:[col,row], req:[nodeId], cost?, cd, rage, tgt, do, if, trig, ic, fx}]}]` (tier 5 = imza).
  - `talentPts(p)`, `treeSpent(p, treeId)`, `nodeCost(node)`, `canLearn(p, node) → {ok, why}`, `learnNode(p, nodeId) → bool`, `resetTree(p, treeId) → bool` (bedel `50 + harcanan×30` altın).
  - `p.tree = {<nodeId>:1}`, `p.loadout = [nodeId×≤8]`; `setSlot(p, i, nodeId)`, `clearSlot(p, i)`.
  - `heroSkills(p)` yuvalardaki aktifleri tarif nesnesi olarak döndürür; `registerPassives(heroUnit)` savaş başında pasiflerin `trig`'lerini `on()` ile kaydeder.
  - `CLASS_SKILLS` kaldırılır.
- [ ] **Step 1: Failing tests** (`tests/trees.test.js`):
  - `puan_hesabi`: lvl 1 → 0, lvl 10 → 9, lvl 100 → 99.
  - `kilitli_dugum_ogrenilmez`: 2. kademe düğümü 7 puan harcanmışken öğrenilemez, puan değişmez; 8 puanda öğrenilir.
  - `maliyet`: 1. kademe 2, imza 8 puan düşer.
  - `sifirlama_yuvalari_temizler`: öğren + yuvaya koy + sıfırla → `p.loadout` boş, altın `50+harcanan×30` azalır.
  - `eski_kayit_acilir`: `tal`, `sk`, `load` alanlı eski bir kayıt nesnesi `restorePlayer` ile açılır, hata yok, `p.tree` boş.
  - `yuva_siniri`: 9. yuva reddedilir.
- [ ] **Step 2:** `node tests/run.js trees` → FAIL.
- [ ] **Step 3:** Uygula; `SAVEF`'e `tree`, `loadout` ekle; `warrior.js`'de 10 ağacın başlık, kural ve giriş metni (spec tablosundaki kural cümleleri), yalnız Yara Haritacısı düğümleri Task 6'da dolacak.
- [ ] **Step 4:** `node tests/run.js` → hepsi PASS.
- [ ] **Step 5:** Commit `feat: yetenek ağaçları, puanlar ve diziliş`.

### Task 4: Düşman bölgeleri, niyet, ön/arka sıra (`js/battle.js`)

**Files:**
- Modify: `js/battle.js`, `js/ui.js`
- Test: `tests/enemy.test.js`

**Interfaces:**
- Produces:
  - Her düşmanda `u.regions = ['head','arm','leg','torso']` (düşman tanımı `d.regions` ile değiştirebilir); bölge adları `REGN = {head:'Baş', arm:'Kol', leg:'Bacak', torso:'Gövde'}`; bölge 3 yarada kırılır: `isBroken(u, r)`. Kırık etkileri: kol → saldırı ×0.7, bacak → sırası 1 geri, baş → yetenek kullanamaz (yalnız temel saldırı).
  - `u.intent = {kind:'attack'|'skill'|'guard'|'heal'|'charge'|'summon', spec, tgt}`; düşman sırası gelmeden `planIntent(u)` ile belirlenir, `enemyTurn` planlanan niyeti uygular.
  - `u.row = 'front'|'back'`; `placeRow(u)`; yakın dövüş yetenekleri (`melee:true`) ön sıra canlıyken arka sıraya ulaşamaz.
- [ ] **Step 1: Failing tests:** `bolge_kirilir` (3 yara → `isBroken`, kol kırıkken düşman hasarı ×0.7), `niyet_uygulanir` (planlanan `kind` ile yapılan eylem aynı), `arka_sira_korunur` (ön sıra canlıyken `melee` yetenek arka sıradakini hedefleyemez).
- [ ] **Step 2:** `node tests/run.js enemy` → FAIL.
- [ ] **Step 3:** Uygula; savaş ekranında düşman üstüne niyet ikonu ve bölge pipleri (`ui.js`), arka sıra yerleşimi `FOEPOS` yanında yeni bir yerleşim tablosu.
- [ ] **Step 4:** `node tests/run.js` ve `/home/claude/test/runall.sh` → PASS.
- [ ] **Step 5:** Commit `feat: düşman bölgeleri, niyet ve sıralar`.

### Task 5: Rün Gecesi arayüzü (yetenek sayfası, diziliş, savaş çubuğu)

**Files:**
- Create: `js/talents.js`, `css/runes.css`, `assets/fonts/` (Silkscreen, VT323)
- Modify: `index.html` (panel `pTalents`), `js/ui.js`, `js/main.js`
- Test: `tests/talents-ui.test.js`

**Interfaces:**
- Consumes: Task 3'ün `TREES`, `canLearn`, `learnNode`, `resetTree`, `setSlot`, `describeSkill`.
- Produces: `renderTalents()`; `act` eylemleri `'talents'`, `'ttree:<id>'`, `'tnode:<id>'`, `'tlearn:<id>'`, `'treset:<id>'`, `'tslot:<i>:<id>'`, `'tunslot:<i>'`; K tuşu paneli açar; HUD menüsünde "Yetenekler".
- Davranış: panel tam ekran ve aşağı kaydırılır; üstte sabit şerit (10 ağaç sekmesi + kalan puan); ağacın başında kural, giriş ve örnek kombo; kademeler yukarıdan aşağı, kilit koşulu her kademenin başında yazılı; düğümler arası bağlantılar `req` alanından çizilir; düğüme tıklayınca sağdan detay paneli (ikon, ad, maliyet, `describeSkill` metni, kombo/köprü notları, öğren düğmesi, yuvaya koy); alt kısımda 8 yuvalı diziliş şeridi. Savaşta altta 1–8 tuşlu çubuk, bekleme ve Öfke göstergesi.
- [ ] **Step 1: Failing tests:** `panel_acilir_kayar` (K ile açılır, `scrollHeight > clientHeight`), `ogren_dugmesi` (tıklayınca `p.tree[id]===1`), `yuvaya_koy` (aktif yuvaya konur, savaş çubuğunda görünür), `tus_1_yetenek_kullanir` (savaşta `1` tuşu ilk yuvadaki yeteneği seçer).
- [ ] **Step 2:** `node tests/run.js talents-ui` → FAIL.
- [ ] **Step 3:** Uygula; fontları yerel kopyadan `@font-face` ile yükle; renkleri `runes.css` değişkenlerinden al.
- [ ] **Step 4:** Testler PASS; ekran görüntüsü al (`tests/out/talents.png`) ve kullanıcıya gönder.
- [ ] **Step 5:** Commit `feat: Rün Gecesi yetenek sayfası ve savaş çubuğu`.

### Task 6: Varlıklar ve Yara Haritacısı ağacı

**Files:**
- Modify: `js/trees/warrior.js`, `js/mechanics.js` (gerekirse yeni `MECH_FN`), `assets/` (ikon/efekt paketi), `index.html` Emeği Geçenler
- Test: `tests/wound-tree.test.js`

**Interfaces:**
- Consumes: Task 2–5'in hepsi.
- Varlıklar: tek bir piksel yetenek ikon seti ve tek bir efekt seti seçilir; kullanıcıya paket adı ve sayfa bağlantısı verilir, kullanıcı indirip ekler. Gelene kadar ikonlar mevcut `ic7` setinden.
- Ağaç içeriği: 8 aktif + 10 pasif, 4 kademe + imza; her düğümün adı benzersiz, hiçbiri düz yüzde artışı değil; en az 6 iç kombo ve Kıyamet Saati'ne bir köprü notu. Örnek düğümler: Bölge Okuması (en az yaralı bölgeye vurur), Neşter Darbesi, Kemik Haritası (kırık bölgeden komşuya sıçrar, iki yara), Topal Bırak (bacağa iki yara), Dört Köşe Hükmü (dört bölge kırıksa infaz), Anatomi Ustası (imza: kırılan her bölge o savaş boyunca kalıcı bir zayıflık bırakır).
- [ ] **Step 1: Failing tests:** `uc_yara_kirar` (aynı bölgeye 3 Neşter Darbesi → kırık), `kemik_haritasi_sicrar` (kırık bölgede 2 yara komşuya gider), `infaz_dort_kirik` (dört kırıkta Dört Köşe Hükmü hedefi öldürür, aksi halde normal hasar), `aciklamalar_tutarli` (her düğümün `describeSkill` metni boş değil ve `pow` değerini içeriyor).
- [ ] **Step 2:** `node tests/run.js wound-tree` → FAIL.
- [ ] **Step 3:** Ağacı ve gereken özel fonksiyonları yaz.
- [ ] **Step 4:** Bütün testler PASS; savaşta oynanış ekran görüntüleri kullanıcıya gönderilir.
- [ ] **Step 5:** Commit `feat: Yara Haritacısı ağacı` ve main'e gönder.

---

## Sonraki plan

Bu dilim onaylanınca: kalan 9 ağaç (ağaç başına bir görev, her biri kendi mekaniğini ve testlerini getirir) ve köprü düğümleri.
